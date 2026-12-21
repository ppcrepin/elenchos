// Elenchos, étape 1 (coquille), complété à l'étape 2 (travail 2-11). Notre seul module natif : ce que le web ne sait
// pas faire (DECISIONS-TECHNIQUES.md, 1.3 et 1.14 ; CONTRAT.md, partie 4). L'interface n'y touche que par
// `public/natif.js`.
//
// Ce qu'il fait :
// - le trousseau : lire, écrire, effacer le jeton de session (P-11 : le seul objet gardé dans le téléphone) ;
// - le vérificateur d'une connexion : 32 octets tirés au hasard et leur empreinte (CONTRAT.md, 2.5) ;
// - la feuille d'Apple, pour se connecter : un jeton signé, avec le nonce donné par le serveur, sans nom ni adresse
//   (D-061, P-03) ;
// - la feuille d'Apple, pour « Tout effacer » : un code d'autorisation neuf, que le serveur échange chez Apple pour
//   révoquer le lien, puis oublie (CONTRAT.md, 2.12) ;
// - la feuille du système pour Google (ASWebAuthenticationSession ; Google refuse sa connexion dans une page intégrée).
//   Elle n'ouvre que la page de Google (`https://accounts.google.com/…`, rendue par `POST /api/connexion/debut`) et ne
//   rend que l'adresse de retour `elenchos://connexion#…`, à cette seule application (CONTRAT.md, 2.5). Le schéma
//   `elenchos` n'est déclaré nulle part dans Info.plist : ni une autre application ni une page ne peut l'ouvrir ;
// - la feuille de partage de l'iPhone (UIActivityViewController), pour le message d'invitation (CONTRAT.md, 2.6) :
//   `navigator.share` demande à WebKit un toucher en cours, qui est perdu après l'échange `POST /api/inviter` ; la
//   feuille native n'en dépend pas, et ne donne à l'application aucun accès aux contacts ;
// - l'appareil (iPhone, iPad ou Mac) et le numéro de fabrication (en-tête `Elenchos-Fabrication`, CONTRAT.md 1.7).
// Le lien universel (`https://…/invitation#lien=…`) ne passe pas ici : iOS le donne à SceneDelegate, qui le passe au
// module officiel du cycle de vie (@capacitor/app, événement `appUrlOpen`, gardé jusqu'à ce que la page l'écoute).
//
// Rien n'est écrit dans les journaux (P-07) : aucune valeur ne sort d'ici, sauf par la réponse à l'interface.
// Les refus portent un code court, jamais une valeur : `requete`, `trousseau`, `hasard`, `annule`, `echec`.
// Une seule feuille de chaque sorte à la fois : une seconde demande, pendant qu'une feuille est ouverte, reçoit `echec`.

import AuthenticationServices
import Capacitor
import CryptoKit
import Foundation
import Security
import UIKit

@objc(ElenchosNatif)
public class ElenchosNatif: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "ElenchosNatif"
    public let jsName = "ElenchosNatif"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "appareil", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "lireJeton", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ecrireJeton", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "effacerJeton", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "verificateur", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "connexionApple", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "autorisationApple", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "connexionGoogle", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "partager", returnType: CAPPluginReturnPromise),
    ]

    /// Le schéma de l'adresse de retour de Google (CONTRAT.md, 2.5 ; `DebutConnexion.schemaRetour` dans contrat.ts).
    static let schemaRetour = "elenchos"

    /// La feuille d'Apple en cours : gardée jusqu'à sa réponse (une seule à la fois). Lue et écrite sur le fil principal.
    private var feuilleApple: FeuilleApple?
    /// La feuille du système en cours (Google) : gardée jusqu'à sa réponse, sinon iOS la fermerait aussitôt.
    private var feuilleSysteme: FeuilleSysteme?
    /// Vrai pendant que la feuille de partage est ouverte.
    private var partageOuvert = false

    // MARK: L'appareil et la fabrication

    /// `{ appareil: 'iphone' | 'ipad' | 'mac', fabrication: number }`. Le jeu est fait pour l'iPhone (D-054) : sur un
    /// Mac, l'interface montre N2 (CONTRAT.md, 2.1) ; sur un iPad, le jeu se joue en mode compatibilité, comme sur
    /// l'iPhone (décision de l'équipe du 21 décembre 2026, règle 2.4.1 d'Apple). Une application pour iPhone ouverte sur
    /// un iPad s'y croit sur un iPhone : on lit donc aussi le modèle de l'appareil.
    @objc func appareil(_ call: CAPPluginCall) {
        let fabrication = Int(Bundle.main.object(forInfoDictionaryKey: "CFBundleVersion") as? String ?? "") ?? 0
        DispatchQueue.main.async {
            let sorte: String
            if ProcessInfo.processInfo.isiOSAppOnMac {
                sorte = "mac"
            } else if UIDevice.current.userInterfaceIdiom == .pad || Self.modele().hasPrefix("iPad") {
                sorte = "ipad"
            } else {
                sorte = "iphone"
            }
            call.resolve(["appareil": sorte, "fabrication": fabrication])
        }
    }

    private static func modele() -> String {
        if let simule = ProcessInfo.processInfo.environment["SIMULATOR_MODEL_IDENTIFIER"] { return simule }
        var infos = utsname()
        uname(&infos)
        return withUnsafePointer(to: &infos.machine) {
            $0.withMemoryRebound(to: CChar.self, capacity: 1) { String(cString: $0) }
        }
    }

    // MARK: Le trousseau (le jeton de session, et rien d'autre)

    /// `{ jeton: string | null }`.
    @objc func lireJeton(_ call: CAPPluginCall) {
        switch Trousseau.lire() {
        case .success(let jeton?): call.resolve(["jeton": jeton])
        case .success(.none): call.resolve(["jeton": NSNull()])
        case .failure: call.reject("trousseau", "trousseau")
        }
    }

    /// `{ jeton: string }` → `{}`. Remplace le jeton précédent (session provisoire, ou ancien compte).
    @objc func ecrireJeton(_ call: CAPPluginCall) {
        guard let jeton = call.getString("jeton"), Self.jetonValide(jeton) else {
            call.reject("requete", "requete")
            return
        }
        if Trousseau.ecrire(jeton) {
            call.resolve()
        } else {
            call.reject("trousseau", "trousseau")
        }
    }

    /// `{}`. Sans erreur s'il n'y avait rien.
    @objc func effacerJeton(_ call: CAPPluginCall) {
        if Trousseau.effacer() {
            call.resolve()
        } else {
            call.reject("trousseau", "trousseau")
        }
    }

    /// Un jeton de session est tiré par le serveur ; on n'en accepte qu'une forme simple (base64url, 16 à 128 signes).
    private static func jetonValide(_ jeton: String) -> Bool {
        let permis = CharacterSet(charactersIn: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_")
        return (16...128).contains(jeton.count) && jeton.unicodeScalars.allSatisfy { permis.contains($0) }
    }

    // MARK: Le vérificateur d'une connexion (CONTRAT.md, 2.5)

    /// `{ verificateur, defi }` : 32 octets tirés au hasard, écrits en base64url (43 signes) ; `defi` est le SHA-256 de
    /// ce texte, en base64url, comme la méthode S256 de PKCE (RFC 7636). L'interface garde `verificateur` dans sa
    /// seule mémoire, envoie `defi` au début de la connexion et `verificateur` à la fin.
    @objc func verificateur(_ call: CAPPluginCall) {
        var octets = [UInt8](repeating: 0, count: 32)
        guard SecRandomCopyBytes(kSecRandomDefault, octets.count, &octets) == errSecSuccess else {
            call.reject("hasard", "hasard")
            return
        }
        let verificateur = Self.base64url(Data(octets))
        let defi = Self.base64url(Data(SHA256.hash(data: Data(verificateur.utf8))))
        call.resolve(["verificateur": verificateur, "defi": defi])
    }

    private static func base64url(_ donnees: Data) -> String {
        donnees.base64EncodedString()
            .replacingOccurrences(of: "+", with: "-")
            .replacingOccurrences(of: "/", with: "_")
            .replacingOccurrences(of: "=", with: "")
    }

    // MARK: La feuille d'Apple (connexion native, puis « Tout effacer »)

    /// `{ nonce }` → `{ jetonIdentite }`. Refus : `annule` (le joueur a fermé la feuille ; rien n'est envoyé),
    /// `echec` (tout le reste). On ne demande que l'identifiant : ni nom, ni adresse (D-061, P-03).
    @objc func connexionApple(_ call: CAPPluginCall) {
        guard let nonce = call.getString("nonce"), (16...256).contains(nonce.count) else {
            call.reject("requete", "requete")
            return
        }
        ouvrirFeuilleApple(call, attendu: .jetonIdentite, nonce: nonce)
    }

    /// `{}` → `{ codeAutorisation }`. La feuille montrée au toucher sur « Tout effacer » (N14, Face ID) : Apple rend un
    /// code d'autorisation neuf, valable cinq minutes et une seule fois, que le serveur échange contre un jeton pour le
    /// révoquer aussitôt (CONTRAT.md, 2.12). Ni nom, ni adresse, ni nonce. Refus : `annule` (l'interface envoie alors
    /// `apple: null`, et l'effacement se fait quand même), `echec`.
    @objc func autorisationApple(_ call: CAPPluginCall) {
        ouvrirFeuilleApple(call, attendu: .codeAutorisation, nonce: nil)
    }

    private func ouvrirFeuilleApple(_ call: CAPPluginCall, attendu: FeuilleApple.Attendu, nonce: String?) {
        DispatchQueue.main.async {
            guard self.feuilleApple == nil else {
                call.reject("echec", "echec")
                return
            }
            let demande = ASAuthorizationAppleIDProvider().createRequest()
            demande.requestedScopes = []
            if let nonce = nonce { demande.nonce = nonce }
            let feuille = FeuilleApple(appel: call, attendu: attendu, fenetre: self.bridge?.viewController?.view.window) { [weak self] in
                self?.feuilleApple = nil
            }
            self.feuilleApple = feuille
            feuille.ouvrir(demande)
        }
    }

    // MARK: La feuille du système, pour Google (CONTRAT.md, 2.5)

    /// `{ adresse, privee }` → `{ adresseRetour }`. `adresse` : la page de Google rendue par `POST /api/connexion/debut`,
    /// en https sur `accounts.google.com` seulement ; toute autre adresse est refusée (`requete`) sans rien ouvrir.
    /// `privee` : vrai pour une feuille privée (sans la session Google de Safari ; iOS ne demande pas d'accord, mais il
    /// faut retaper son mot de passe) ; faux pour une feuille partagée (CONTRAT.md, partie 9, point 7).
    /// `adresseRetour` : l'adresse `elenchos://connexion#…` à laquelle Google, puis notre serveur, ont mené la feuille.
    /// Refus : `annule` (le joueur a fermé la feuille ou refusé l'accord d'iOS ; rien n'est envoyé), `echec`.
    @objc func connexionGoogle(_ call: CAPPluginCall) {
        guard let texte = call.getString("adresse"), let adresse = Self.adresseGoogle(texte) else {
            call.reject("requete", "requete")
            return
        }
        let privee = call.getBool("privee") ?? false
        DispatchQueue.main.async {
            guard self.feuilleSysteme == nil else {
                call.reject("echec", "echec")
                return
            }
            let feuille = FeuilleSysteme(appel: call, fenetre: self.bridge?.viewController?.view.window) { [weak self] in
                self?.feuilleSysteme = nil
            }
            self.feuilleSysteme = feuille
            feuille.ouvrir(adresse, privee: privee)
        }
    }

    /// La page de Google, et elle seule : https, `accounts.google.com`, sans nom d'utilisateur, mot de passe, port ni
    /// « # ». 4 096 signes au plus.
    private static func adresseGoogle(_ texte: String) -> URL? {
        guard texte.count <= 4096,
              let composants = URLComponents(string: texte),
              composants.scheme == "https",
              composants.host == "accounts.google.com",
              composants.user == nil, composants.password == nil, composants.port == nil, composants.fragment == nil else {
            return nil
        }
        return composants.url
    }

    // MARK: La feuille de partage (CONTRAT.md, 2.6)

    /// `{ texte }` → `{}`, une fois le message passé à une application (Messages, WhatsApp, Mail, Copier…). Le texte
    /// est le message d'invitation avec son lien, tel que l'écran Inviter le compose. Refus : `annule` (le joueur a
    /// fermé la feuille sans rien envoyer), `echec` (une autre feuille est déjà ouverte), `requete`.
    @objc func partager(_ call: CAPPluginCall) {
        guard let texte = call.getString("texte"), (1...4000).contains(texte.count) else {
            call.reject("requete", "requete")
            return
        }
        DispatchQueue.main.async {
            guard !self.partageOuvert, let hote = self.bridge?.viewController, hote.presentedViewController == nil else {
                call.reject("echec", "echec")
                return
            }
            let feuille = UIActivityViewController(activityItems: [texte], applicationActivities: nil)
            feuille.excludedActivityTypes = [.assignToContact, .saveToCameraRoll, .print, .addToReadingList]
            feuille.completionWithItemsHandler = { [weak self] _, fait, _, _ in
                self?.partageOuvert = false
                if fait {
                    call.resolve()
                } else {
                    call.reject("annule", "annule")
                }
            }
            // Sur un iPad, la feuille peut être une bulle, qui doit savoir d'où elle part (en mode compatibilité, iOS la
            // montre d'ordinaire comme sur l'iPhone ; par prudence).
            if let bulle = feuille.popoverPresentationController {
                bulle.sourceView = hote.view
                bulle.sourceRect = CGRect(x: hote.view.bounds.midX, y: hote.view.bounds.maxY, width: 0, height: 0)
                bulle.permittedArrowDirections = []
            }
            self.partageOuvert = true
            hote.present(feuille, animated: true)
        }
    }
}

/// La fenêtre où montrer une feuille : celle de l'application, sinon la fenêtre active de la scène.
private func ancreDeFeuille(_ fenetre: UIWindow?) -> ASPresentationAnchor {
    if let fenetre = fenetre { return fenetre }
    let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
    return scenes.flatMap { $0.windows }.first { $0.isKeyWindow } ?? scenes.first?.windows.first ?? ASPresentationAnchor()
}

/// Le trousseau : un seul élément, lisible seulement par cette application, seulement sur cet iPhone (jamais copié
/// par iCloud ni dans une sauvegarde vers un autre appareil), et seulement après le premier déverrouillage depuis le
/// démarrage (DECISIONS-TECHNIQUES.md, 1.3).
private enum Trousseau {
    private static func element() -> [String: Any] {
        [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: "elenchos",
            kSecAttrAccount as String: "session",
        ]
    }

    static func lire() -> Result<String?, Error> {
        var demande = element()
        demande[kSecReturnData as String] = true
        demande[kSecMatchLimit as String] = kSecMatchLimitOne
        var resultat: AnyObject?
        let statut = SecItemCopyMatching(demande as CFDictionary, &resultat)
        if statut == errSecItemNotFound { return .success(nil) }
        guard statut == errSecSuccess, let donnees = resultat as? Data, let jeton = String(data: donnees, encoding: .utf8) else {
            return .failure(NSError(domain: "trousseau", code: Int(statut)))
        }
        return .success(jeton)
    }

    static func ecrire(_ jeton: String) -> Bool {
        guard effacer() else { return false }
        var demande = element()
        demande[kSecValueData as String] = Data(jeton.utf8)
        demande[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        return SecItemAdd(demande as CFDictionary, nil) == errSecSuccess
    }

    static func effacer() -> Bool {
        let statut = SecItemDelete(element() as CFDictionary)
        return statut == errSecSuccess || statut == errSecItemNotFound
    }
}

/// Une demande à la feuille d'Apple, de son ouverture à sa réponse : le jeton signé (connexion), ou le code
/// d'autorisation (« Tout effacer »).
private final class FeuilleApple: NSObject, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    enum Attendu {
        case jetonIdentite
        case codeAutorisation
    }

    private let appel: CAPPluginCall
    private let attendu: Attendu
    private weak var fenetre: UIWindow?
    private let fin: () -> Void
    private var controleur: ASAuthorizationController?

    init(appel: CAPPluginCall, attendu: Attendu, fenetre: UIWindow?, fin: @escaping () -> Void) {
        self.appel = appel
        self.attendu = attendu
        self.fenetre = fenetre
        self.fin = fin
    }

    func ouvrir(_ demande: ASAuthorizationAppleIDRequest) {
        let controleur = ASAuthorizationController(authorizationRequests: [demande])
        controleur.delegate = self
        controleur.presentationContextProvider = self
        self.controleur = controleur
        controleur.performRequests()
    }

    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        ancreDeFeuille(fenetre)
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        guard let identite = authorization.credential as? ASAuthorizationAppleIDCredential else {
            appel.reject("echec", "echec")
            fin()
            return
        }
        switch attendu {
        case .jetonIdentite:
            if let donnees = identite.identityToken, let jeton = String(data: donnees, encoding: .utf8) {
                appel.resolve(["jetonIdentite": jeton])
            } else {
                appel.reject("echec", "echec")
            }
        case .codeAutorisation:
            if let donnees = identite.authorizationCode, let code = String(data: donnees, encoding: .utf8), Self.codeValide(code) {
                appel.resolve(["codeAutorisation": code])
            } else {
                appel.reject("echec", "echec")
            }
        }
        fin()
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        if (error as? ASAuthorizationError)?.code == .canceled {
            appel.reject("annule", "annule")
        } else {
            appel.reject("echec", "echec")
        }
        fin()
    }

    /// Un code d'autorisation d'Apple : 1 à 2 048 signes ASCII visibles (lettres, chiffres, points, tirets…).
    private static func codeValide(_ code: String) -> Bool {
        (1...2048).contains(code.count) && code.unicodeScalars.allSatisfy { (0x21...0x7E).contains($0.value) }
    }
}

/// Une demande à la feuille du système (Google), de son ouverture à l'adresse de retour.
private final class FeuilleSysteme: NSObject, ASWebAuthenticationPresentationContextProviding {
    private let appel: CAPPluginCall
    private weak var fenetre: UIWindow?
    private let fin: () -> Void
    private var session: ASWebAuthenticationSession?

    init(appel: CAPPluginCall, fenetre: UIWindow?, fin: @escaping () -> Void) {
        self.appel = appel
        self.fenetre = fenetre
        self.fin = fin
    }

    func ouvrir(_ adresse: URL, privee: Bool) {
        let rendre: ASWebAuthenticationSession.CompletionHandler = { [weak self] retour, erreur in
            DispatchQueue.main.async { self?.terminer(retour, erreur) }
        }
        let session: ASWebAuthenticationSession
        if #available(iOS 17.4, *) {
            session = ASWebAuthenticationSession(url: adresse, callback: .customScheme(ElenchosNatif.schemaRetour), completionHandler: rendre)
        } else {
            session = ASWebAuthenticationSession(url: adresse, callbackURLScheme: ElenchosNatif.schemaRetour, completionHandler: rendre)
        }
        session.presentationContextProvider = self
        session.prefersEphemeralWebBrowserSession = privee
        self.session = session
        if !session.start() {
            self.session = nil
            appel.reject("echec", "echec")
            fin()
        }
    }

    func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor {
        ancreDeFeuille(fenetre)
    }

    private func terminer(_ retour: URL?, _ erreur: Error?) {
        guard session != nil else { return }
        session = nil
        if let retour = retour {
            if Self.retourValide(retour) {
                appel.resolve(["adresseRetour": retour.absoluteString])
            } else {
                appel.reject("echec", "echec")
            }
        } else if let erreur = erreur as? ASWebAuthenticationSessionError, erreur.code == .canceledLogin {
            appel.reject("annule", "annule")
        } else {
            appel.reject("echec", "echec")
        }
        fin()
    }

    /// `elenchos://connexion#…`, sans « ? », 512 signes au plus. L'interface lit le code après « # »
    /// (`codeDuRetourGoogle`, public/ecran.js) ; ici, on refuse seulement ce qui n'a pas cette forme.
    private static func retourValide(_ retour: URL) -> Bool {
        guard let composants = URLComponents(url: retour, resolvingAgainstBaseURL: false) else { return false }
        return composants.scheme == ElenchosNatif.schemaRetour && composants.host == "connexion" && composants.query == nil
            && composants.fragment != nil && retour.absoluteString.count <= 512
    }
}
