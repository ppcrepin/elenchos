// Généré par Capacitor 8.5.3 (`npx cap add ios`), puis adapté pour Elenchos (étape 1, coquille) : la fenêtre porte
// notre contrôleur, qui inscrit le module natif d'Elenchos (ElenchosBridgeViewController.swift). La fenêtre est faite
// ici seulement : l'application n'a pas de storyboard.

import Capacitor
import UIKit

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = ElenchosBridgeViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    // Le lien universel `https://…/invitation#lien=…` (étape 2, travail 2-11 ; CONTRAT.md, 2.2 et partie 4) arrive par
    // `continue userActivity`, ou dans `connectionOptions` si le lien a lancé l'application : le proxy de Capacitor le
    // passe au module officiel du cycle de vie, qui le garde jusqu'à ce que l'interface écoute `appUrlOpen`. Le retour
    // de Google `elenchos://connexion#…` ne passe pas ici : la feuille du système le rend directement au module natif
    // (ElenchosNatif.swift), et le schéma `elenchos` n'est pas déclaré dans Info.plist. `openURLContexts` ne reçoit
    // donc rien ; il reste branché comme Capacitor le prévoit.
    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}
