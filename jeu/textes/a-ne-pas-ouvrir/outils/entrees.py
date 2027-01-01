"""Le registre des entrées et le jugement des formes à l'entrée (C21 ; D-162, précisée par D-164), pour les outils de
Contenu. C'est le seul endroit où ces outils lisent le registre : construire.py et planifier.py chargent ce fichier.

Calqué sur le serveur (jeu/src/serveur/controles-textes.ts) : `lire_entrees` est `lireEntrees`, `cle_de_formes` est
`cleDeFormes`, `porte_phrase_fixe` est `portePhraseFixe`, `entree_passe` est `entreePasse`, `juger_les_entrees` est
`jugerLesEntrees`, `formes_hors_bornes` est `formesHorsBornes`, `c21` est la partie C21 de `controlerLeLot`, et
`registre_du_lot` est `registreDuLot` (sans le verdict). Les constats ont la forme du serveur (sorte, texte, endroit,
motif) ; les cas communs du serveur (jeu/tests/socle/c21-cas-communs.json) les vérifient : cas_communs.py.

Le registre (`entrees.json`, à côté du lot ; FORMAT.md, partie 7) : {"format": "elenchos-entrees/1", "phraseFixe":
<chaîne non vide, ou null>, "premierJour": "AAAA-MM-JJ", "entrees": [{"id": "T12", "rang": 9, "rangEntree": 9, "cle":
"<8 hexa>"(, "saute": true)}]} ; `rangEntree` est le rang au socle, ou celui du dernier jugement à l'entrée (D-166 point
1 ; format revu le 26 décembre, commit cafc472a de la branche du serveur) ; `premierJour`, le premier jour du lot, donné à
l'inscription (seconde revue, D6, commit 322b90a0) : un autre premier jour bloque C21. Il est écrit par
l'outil du serveur (`--inscrire-entrees`), jamais par Contenu. Un texte du jour est, au moment du contrôle : sauté (sa
ligne porte `saute` à son rang), servi (son jour est ouvert), entré (même rang, même clé), ou il entre et il est jugé
pour chaque forme qu'il porte (aucune pour un rejet de procédure). Un texte sauté dont le jour n'est pas ouvert bloque
(« sauté avant son jour »), sauf si son jour de jeu vient au plus deux jours après le jour du gel (D-202 points 1 et 2 :
le gel des soirs vides ; le jour du gel est le jour de jeu une demi-heure après l'heure du contrôle, `jour_du_gel`) ;
sans jour du gel, la règle d'avant. Accepté, il n'est ni jugé ni compté, comme tout texte sauté.

Les fenêtres (D-170, qui précise D-155 point 1 et modifie D-159 point 2, D-164 point 5 et D-166 point 2) :
- à l'entrée, les fenêtres de 28 jours complètes qui contiennent le jour du texte (`juger_les_entrees`, en rangs, comme
  le serveur ; `fenetres_refusees`, en positions, pour la table et le planificateur) : ses 28 rangs
  sont placés, à partir du jour 1, et elle finit au plus tard au dernier jour écrit ; pour des textes qui entrent
  ensemble (D-170 point 2, précisé par Game design le 26 décembre : la lecture du constructeur), le dernier jour écrit
  se compte, pour chacun, sans les textes du groupe d'un rang plus grand : c'est le plus grand de deux rangs, le dernier
  rang des textes qui n'entrent pas (servis, entrés, sautés) et le sien ; un texte du groupe d'un rang plus grand, rejet
  de procédure compris, n'entre dans aucun compte, et sous cette borne il compte comme placé, comme un jour sauté. Pour
  des textes qui entrent à la fin du lot, c'est la seule fenêtre qui finit à son rang. Un jour sauté compte comme placé,
  et son texte n'entre dans aucun compte ;
- pour la mesure de l'écart (D-164 point 5), la condition du décalage (D-166 point 1) et la note du serveur (D-166
  point 2) : les fenêtres complètes, et celles qui finissent dans les 7 jours après le dernier jour écrit
  (`mesure_du_vieillissement`, et `ecarts_maximaux`, qui est `ecartsMaximaux` : l'écart maximal de chaque forme, et la
  note « écart de deux textes ou plus » du serveur) ;
- pour l'échange où rien ne bouge (D-159 point 3) : toutes les fenêtres, finies ou non (`memes_comptes_des_formes`).

Les minuscules du premier mot : le serveur prend `toLowerCase` (JavaScript), ces outils `lower()` (Python). Les deux
diffèrent sur quelques lettres récentes d'Unicode (vérifié le 26 décembre 2026 : Node 22, Unicode 17, contre Python
3.13, Unicode 15.1 : 55 lettres, toutes hors de l'alphabet latin). `premier_mot_sur` dit si un premier mot ne contient
que des caractères où les deux s'accordent (latin, de U+0000 à U+024F et de U+1E00 à U+1EFF, et les
diacritiques combinants, de U+0300 à U+036F) ; sinon la clé de formes
calculée ici peut différer de celle du serveur, et construire.py le bloque.
"""
import datetime
import hashlib
import json
import os
import re
import unicodedata

FORMAT_ENTREES = 'elenchos-entrees/1'
NOM_ENTREES = 'entrees.json'
FENETRE = 28
# Le gel des soirs vides (D-202 points 1 et 2) : le jour du gel est le jour de jeu MARGE_DU_GEL_MINUTES après l'heure du
# contrôle ; un texte pas encore ouvert peut être déclaré sauté si son jour vient au plus GEL_JOURS_SAUTABLES jours de
# jeu après le jour du gel, comme au serveur.
MARGE_DU_GEL_MINUTES = 30
GEL_JOURS_SAUTABLES = 2
# D-164 point 5 : on revient vers Game design dès un écart de deux textes, sur une fenêtre, pour une forme.
ECART_GAME_DESIGN = 2
# D-170 point 3 : la mesure lit aussi les fenêtres qui finissent dans les 7 jours après le dernier jour écrit.
JOURS_APRES = 7
LECTURES_PAR_DEFAUT = {'entreeChangee': 'rejugee', 'servisExemptes': True}
ABSENT = 'absent'

_ID = re.compile('T[0-9]{2}')
_CLE = re.compile('[0-9a-f]{8}')
_DATE = re.compile('[0-9]{4}-[0-9]{2}-[0-9]{2}')
_ENTIER_SUR = 2 ** 53 - 1


def nfc(s):
    return unicodedata.normalize('NFC', s)


# --- La lecture du registre ------------------------------------------------------------------------------------------

def _refus_constante(x):
    raise ValueError(x)


def lire_entrees(octets):
    """Le registre lu dans `octets`, comme `lireEntrees` : {'phraseFixe': str | None, 'premierJour': 'AAAA-MM-JJ',
    'entrees': {id: ligne}}, les lignes ({'id', 'rang', 'rangEntree', 'cle', 'saute'}) dans l'ordre du fichier ; None
    s'il est illisible (pas du JSON en UTF-8, un autre format, une clé manquante ou en trop, une phrase vide, un premier
    jour qui n'est pas une date valide, un identifiant mal formé, un rang qui n'est pas un entier positif, une clé qui
    n'a pas huit chiffres hexadécimaux, `saute` autre que true, un identifiant ou un rang en double). Le premier jour est
    gardé au registre depuis la seconde revue du serveur (D6, commit 322b90a0)."""
    try:
        texte = bytes(octets).decode('utf-8')
        if texte.startswith('\ufeff'):  # TextDecoder retire la marque d'ordre en tête
            texte = texte[1:]
        v = json.loads(texte, parse_constant=_refus_constante)
    except (UnicodeDecodeError, ValueError):
        return None
    if not isinstance(v, dict) or sorted(v) != ['entrees', 'format', 'phraseFixe', 'premierJour'] \
            or v['format'] != FORMAT_ENTREES or not isinstance(v['entrees'], list) or not date_valide(v['premierJour']):
        return None
    phrase = v['phraseFixe']
    if phrase is not None and (not isinstance(phrase, str) or nfc(phrase) == ''):
        return None
    entrees, rangs = {}, set()
    for e in v['entrees']:
        if not isinstance(e, dict) or sorted(e) not in (['cle', 'id', 'rang', 'rangEntree'],
                                                         ['cle', 'id', 'rang', 'rangEntree', 'saute']):
            return None
        i, rang, rang_entree, cle = e['id'], _rang(e['rang']), _rang(e['rangEntree']), e['cle']
        if not isinstance(i, str) or not _ID.fullmatch(i) or rang is None or rang_entree is None \
                or not isinstance(cle, str) or not _CLE.fullmatch(cle) or ('saute' in e and e['saute'] is not True):
            return None
        if i in entrees or rang in rangs:
            return None
        entrees[i] = {'id': i, 'rang': rang, 'rangEntree': rang_entree, 'cle': cle, 'saute': e.get('saute') is True}
        rangs.add(rang)
    return {'phraseFixe': None if phrase is None else nfc(phrase), 'premierJour': v['premierJour'], 'entrees': entrees}


def _rang(x):
    """Un rang valide (entier sûr de JavaScript, au moins 1 : 9, 9.0 ou 9e0, que JSON.parse rend pareil ; jamais true),
    ou None."""
    if isinstance(x, float) and x.is_integer():
        x = int(x)
    return x if isinstance(x, int) and not isinstance(x, bool) and 1 <= x <= _ENTIER_SUR else None


def lire_registre(chemin):
    """Le registre du fichier `chemin` : ABSENT s'il n'existe pas, None s'il est illisible, sinon le registre."""
    if not os.path.exists(chemin):
        return ABSENT
    with open(chemin, 'rb') as f:
        return lire_entrees(f.read())


def chemin_du_registre(chemin_du_lot, donne=None):
    """Le registre d'un lot : celui donné, sinon `entrees.json` à côté du lot (comme l'outil du serveur)."""
    return donne or os.path.join(os.path.dirname(os.path.abspath(chemin_du_lot)), NOM_ENTREES)


# --- Les formes et la clé de formes ----------------------------------------------------------------------------------

def premier_mot(titre):
    """Le premier mot du titre, coupé à la première espace (U+0020), en minuscules (`premierMot` du serveur)."""
    return titre.split(' ')[0].lower()


def premier_mot_sur(titre):
    """Vrai si les minuscules du premier mot sont les mêmes en JavaScript et en Python (voir en tête du fichier) : latin,
    et les diacritiques combinants (U+0300 à U+036F, sans casse, qu'un titre en NFD porte ; cas commun
    « premier-mot-titre-en-nfd »)."""
    return all(ord(c) < 0x250 or 0x300 <= ord(c) <= 0x36F or 0x1E00 <= ord(c) <= 0x1EFF for c in titre.split(' ')[0])


def issue_comptee(t):
    """« adopte » ou « rejete » ; None pour un rejet de procédure, qui n'entre dans aucun compte."""
    return None if t['vote']['rejetDeProcedure'] else t['vote']['issue']


def porte_phrase_fixe(t, phrase):
    """Une des lignes est exactement la phrase, ligne entière, en NFC ; une phrase vide ne reconnaît rien."""
    p = nfc(phrase)
    return p != '' and any(nfc(l) == p for l in t['lignes'])


def json_canonique(v):
    """Le JSON canonique du serveur (FORMAT.md, partie 5), pour les valeurs de la clé de formes."""
    if v is None or isinstance(v, bool):
        return json.dumps(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, str):
        return json.dumps(nfc(v), ensure_ascii=False)
    if isinstance(v, list):
        return '[' + ','.join(json_canonique(x) for x in v) + ']'
    if isinstance(v, dict):
        return '{' + ','.join(f'{json.dumps(k, ensure_ascii=False)}:{json_canonique(v[k])}' for k in sorted(v)) + '}'
    raise TypeError('valeur hors du JSON')


def cle_de_formes(t, phrase):
    """Les huit premiers caractères hexadécimaux du SHA-256 de ["elenchos-formes/1", premier mot, objet, issue comptée,
    porte la phrase]."""
    porte = phrase is not None and porte_phrase_fixe(t, phrase)
    valeur = ['elenchos-formes/1', premier_mot(t['titre']), t['vote']['objet'], issue_comptee(t), porte]
    return hashlib.sha256(json_canonique(valeur).encode('utf-8')).hexdigest()[:8]


def formes_du_texte(t, phrase):
    """« titre:… », « objet:… », et « phrase » s'il la porte (avec une phrase) ; rien pour un rejet de procédure."""
    if issue_comptee(t) is None:
        return []
    f = [f"titre:{premier_mot(t['titre'])}", f"objet:{t['vote']['objet']}"]
    if phrase is not None and porte_phrase_fixe(t, phrase):
        f.append('phrase')
    return f


def forme_de_case(f, forme_phrase):
    """Une forme des cases de la table (« Supprimer », « objet:amendement », la forme de la phrase) écrite comme celles
    du serveur, pour juger les cases prévues avec la même règle que les textes."""
    if f == forme_phrase:
        return 'phrase'
    if f.startswith('objet:'):
        return f
    return 'titre:' + f.lower()


def sorte_de_forme(forme):
    return 'premier mot du titre' if forme.startswith('titre:') else 'objet du vote' if forme.startswith('objet:') \
        else 'phrase fixe'


# --- Le jugement à l'entrée ------------------------------------------------------------------------------------------

def entree_passe(a0, r0, adopte):
    """D-155 point 1, en entiers : un texte qui entre passe-t-il une fenêtre où sa forme compte, sans lui, a0 adoptés et
    r0 rejetés ?"""
    a = a0 + (1 if adopte else 0)
    r = r0 + (0 if adopte else 1)
    n = a + r
    if n < 3:
        return True
    if 3 * a >= n and 3 * r >= n:
        return True
    n0 = a0 + r0
    m, m0 = (a, a0) if 3 * a < n else (r, r0)
    return n0 > 0 and m * n0 > m0 * n


def fenetres_refusees(suite, p, formes, compte, adopte, limite=None):
    """Les formes `formes` de l'élément de position p de `suite` (ordonnée par rang, la position 0 étant le jour 1), qui
    entre : pour chacune, le premier début (position) de fenêtre complète contenant p qui ne passe pas, ou rien (D-170
    point 2). Une fenêtre est complète si elle commence au jour 1 ou après et finit au plus tard à la position
    `limite` (par défaut, la dernière de `suite`). Chaque fenêtre compte les éléments q ≠ p pour lesquels compte(q) est
    vrai, d'après leur forme (`suite[q]['formes']`) et leur issue (`suite[q]['adopte']`). Rend [(forme, début), …],
    une fois par forme, dans l'ordre des formes."""
    limite = len(suite) - 1 if limite is None else limite
    refus = []
    for forme in formes:
        for debut in range(max(0, p - FENETRE + 1), min(p, limite - FENETRE + 1) + 1):
            a0 = r0 = 0
            for q in range(debut, min(len(suite), debut + FENETRE)):
                if q == p or not compte(q) or forme not in suite[q]['formes']:
                    continue
                if suite[q]['adopte']:
                    a0 += 1
                else:
                    r0 += 1
            if not entree_passe(a0, r0, adopte):
                refus.append((forme, debut))
                break
    return refus


def _fenetres(xs, taille):
    if len(xs) <= taille:
        return [list(xs)] if xs else []
    return [xs[i:i + taille] for i in range(len(xs) - taille + 1)]


def forme_possible(a, r, place):
    if a + r < 3:
        return True
    manque = -(-r // 2) - a if r > 2 * a else -(-a // 2) - r if a > 2 * r else 0
    return manque <= place


def formes_hors_bornes(jour, formes_de, place):
    """Chaque (forme, fenêtre) hors bornes du lot écrit : [(forme, numéro de fenêtre, textes de la fenêtre)]."""
    sortie = []
    for i, f in enumerate(_fenetres(jour, FENETRE)):
        comptes = {}
        for t in f:
            issue = issue_comptee(t)
            if issue is None:
                continue
            for forme in formes_de(t):
                x = comptes.setdefault(forme, [0, 0])
                x[0 if issue == 'adopte' else 1] += 1
        for forme, (a, r) in comptes.items():
            n = a + r
            if n < 3 or (3 * a >= n and 3 * a <= 2 * n):
                continue
            if place is not None and forme_possible(a, r, place):
                continue
            sortie.append((forme, i + 1, f))
    return sortie


def date_valide(s):
    if not isinstance(s, str) or not _DATE.fullmatch(s):
        return False
    try:
        datetime.date.fromisoformat(s)
        return True
    except ValueError:
        return False


def jour_de_jeu_du_rang(premier_jour, rang):
    return (datetime.date.fromisoformat(premier_jour) + datetime.timedelta(days=rang)).isoformat()


def jour_de_jeu(maintenant=None):
    """Le jour de jeu en cours : le jour civil de Paris avant 18h, le lendemain à partir de 18h (horloge.ts)."""
    from zoneinfo import ZoneInfo
    m = (maintenant or datetime.datetime.now(datetime.timezone.utc)).astimezone(ZoneInfo('Europe/Paris'))
    return (m.date() + datetime.timedelta(days=1 if m.hour >= 18 else 0)).isoformat()


def jour_du_gel(maintenant=None):
    """Le jour du gel des soirs vides (D-202 point 1) : le jour de jeu une demi-heure après l'heure du contrôle. Après
    17h30 (heure de Paris), c'est donc le lendemain. La marge est une prudence, non une mesure."""
    m = maintenant or datetime.datetime.now(datetime.timezone.utc)
    return jour_de_jeu(m + datetime.timedelta(minutes=MARGE_DU_GEL_MINUTES))


def juger_les_entrees(jour, registre, premier_jour=None, jour_de_jeu_import=None, lectures=None, place=None,
                      jour_du_gel=None):
    """`jugerLesEntrees` : les constats de C21 avec le registre, [(sorte, texte ou None, endroit, motif)], dans l'ordre
    du serveur. `jour` : les textes du jour, par rang. `jour_du_gel` (AAAA-MM-JJ, facultatif ; D-202 point 2) : un texte
    déclaré sauté dont le jour n'est pas ouvert passe s'il vient au plus `GEL_JOURS_SAUTABLES` jours de jeu après ce
    jour-là ; sans lui, il est « sauté avant son jour »."""
    lectures = lectures or LECTURES_PAR_DEFAUT
    phrase = registre['phraseFixe']
    pj = premier_jour if premier_jour and date_valide(premier_jour) else None
    jj = jour_de_jeu_import if pj is not None and jour_de_jeu_import and date_valide(jour_de_jeu_import) else None

    gel = jour_du_gel if pj is not None and jour_du_gel and date_valide(jour_du_gel) else None
    borne_du_gel = ((datetime.date.fromisoformat(gel) + datetime.timedelta(days=GEL_JOURS_SAUTABLES)).isoformat()
                    if gel is not None else None)

    def ouvert(t):
        return jj is not None and pj is not None and jour_de_jeu_du_rang(pj, t['rang']) <= jj

    def fige(t):
        # Le soir du texte a déjà pu être annoncé vide (D-202 point 2) : il vient au plus deux jours après le gel.
        return borne_du_gel is not None and jour_de_jeu_du_rang(pj, t['rang']) <= borne_du_gel

    c = []
    # Le premier jour gardé au registre (seconde revue du serveur, D6) : un autre premier jour bloque.
    if premier_jour and premier_jour != registre['premierJour']:
        c.append(('bloquant', None, 'entrees', 'premier jour différent du registre'))
    ids = {t['id'] for t in jour}
    for e in registre['entrees'].values():
        if e['id'] not in ids:
            c.append(('bloquant', e['id'], 'entrees', 'entrée sans texte'))
    formes = {t['id']: formes_du_texte(t, phrase) for t in jour}
    comptes, sautes, entrants = set(), set(), []
    for t in jour:
        e = registre['entrees'].get(t['id'])
        if e is not None and e['saute'] and e['rang'] == t['rang']:
            sautes.add(t['id'])
            if jj is not None and not ouvert(t) and not fige(t):
                c.append(('bloquant', t['id'], 'entrees', 'sauté avant son jour'))
            continue
        if lectures['servisExemptes'] and ouvert(t):
            if e is None or e['rang'] != t['rang']:
                c.append(('note', t['id'], 'entrees', 'jour ouvert sans ligne'))
            comptes.add(t['id'])
            continue
        if e is not None and e['rang'] == t['rang'] and e['cle'] == cle_de_formes(t, phrase):
            comptes.add(t['id'])
            continue
        if e is not None:
            # Inscrit, pas encore servi, changé : rejugé et signalé, même devenu un rejet de procédure, qui n'a plus de
            # forme à juger (D-166 point 2) ; ou bloqué, avec la lecture « bloquee », s'il porte une forme.
            ou = 'entrees:cle' if e['rang'] == t['rang'] else 'entrees:rang'
            if lectures['entreeChangee'] == 'bloquee' and formes[t['id']]:
                c.append(('bloquant', t['id'], ou, 'entrée changée'))
                comptes.add(t['id'])
                continue
            c.append(('note', t['id'], ou, 'entrée rejugée'))
        if not formes[t['id']]:
            continue
        entrants.append(t)
    # D-170 point 2, précisé (lecture du constructeur, confirmée par Game design) : pour chaque texte qui entre, la
    # fenêtre [d, d + 27] (en rangs) est complète si d ≥ 1 et si elle finit au plus tard au plus grand de deux rangs :
    # le dernier rang des textes qui n'entrent pas (servis, entrés, sautés) et le sien. Elle compte les textes servis et
    # entrés, et ceux qui entrent avant lui ; jamais ceux qui entrent après lui (ils comptent comme placés, sans compter).
    # Seconde revue du registre, D1 (principe de Game design ; serveur, commit 9c7b5d96) : un rang déjà placé avant la
    # passe le reste, même si son texte est rejugé ou remplacé (ce texte n'y compte pas, comme un jour sauté) : les rangs
    # des lignes du registre, et ceux que la déclaration a retirés dans la passe (`rangsRetires`, en mémoire, jamais
    # écrits), s'ils portent un texte du jour.
    rangs_du_jour = {t['rang'] for t in jour}
    occupes = [r for r in [e['rang'] for e in registre['entrees'].values()] + sorted(registre.get('rangsRetires', ()))
               if r in rangs_du_jour]
    place_avant = max([t['rang'] for t in jour if t['id'] in comptes or t['id'] in sautes] + occupes, default=0)
    for x in entrants:
        fin = max(place_avant, x['rang'])
        adopte = issue_comptee(x) == 'adopte'
        for forme in formes[x['id']]:
            for debut in range(max(1, x['rang'] - FENETRE + 1), min(x['rang'], fin - FENETRE + 1) + 1):
                a0 = r0 = 0
                for t in jour:
                    if t['rang'] < debut or t['rang'] >= debut + FENETRE:
                        continue
                    if t['id'] == x['id'] or t['id'] not in comptes or forme not in formes[t['id']]:
                        continue
                    if issue_comptee(t) == 'adopte':
                        a0 += 1
                    else:
                        r0 += 1
                if entree_passe(a0, r0, adopte):
                    continue
                c.append(('bloquant', x['id'], f'{sorte_de_forme(forme)}:fenetre:{debut}', 'forme qui annonce le vote'))
                break
        comptes.add(x['id'])
    entrent = {t['id'] for t in entrants}
    vieillies = set()
    for forme, fenetre, textes in formes_hors_bornes(jour, lambda t: [] if t['id'] in sautes else formes[t['id']], place):
        if forme in vieillies or any(t['id'] in entrent and forme in formes[t['id']] for t in textes):
            continue
        vieillies.add(forme)
        c.append(('note', None, f'{sorte_de_forme(forme)}:fenetre:{fenetre}', 'forme vieillie'))
    # L'écart de deux textes ou plus (D-164 point 5 ; D-166 point 2 ; D-170 point 3) : une note par forme, à la première
    # fenêtre de son écart maximal, sans les textes sautés. Elle ne change pas le verdict.
    for forme, (e, d) in ecarts_maximaux(jour, phrase, sautes).items():
        if e >= ECART_GAME_DESIGN:
            c.append(('note', None, f'{sorte_de_forme(forme)}:fenetre:{d}:ecart:{e}', 'écart de deux textes ou plus'))
    return c


def c21(jour, registre, premier_jour=None, jour_de_jeu_import=None, lectures=None, place=None, jour_du_gel=None):
    """La partie C21 du contrôle du serveur : avec un registre lisible, `juger_les_entrees` ; illisible (None), une note
    et la règle sur le lot entier ; absent (ABSENT), la règle sur le lot entier (premier mot du titre, objet du vote)."""
    c = []
    if registre is None:
        c.append(('note', None, 'entrees', 'registre des entrées illisible'))
    if registre not in (None, ABSENT):
        return c + juger_les_entrees(jour, registre, premier_jour, jour_de_jeu_import, lectures, place, jour_du_gel)
    vues = set()
    for forme, fenetre, _ in formes_hors_bornes(jour, lambda t: formes_du_texte(t, None), place):
        if forme in vues:
            continue
        vues.add(forme)
        c.append(('bloquant', None, f'{sorte_de_forme(forme)}:fenetre:{fenetre}', 'forme qui annonce le vote'))
    return c


def memes_comptes_des_formes(jour, phrase, exclus, x, y):
    """L'échange où rien ne bouge (D-159 point 3 ; D-170 point 3 : toutes les fenêtres, finies ou non), comme
    `memesComptesDesFormes` du serveur : vrai si, pour chaque forme, chaque fenêtre de 28 rangs (qui commence à un rang
    du lot) compte les mêmes adoptés et les mêmes rejetés avec x et y à leurs rangs et avec leurs rangs échangés. Les
    textes de `exclus` (les sautés) n'y comptent pas. Pour vérifier un échange avant de le déclarer au serveur."""
    def signature(rang_de):
        ordre = sorted(jour, key=rang_de)
        parties = []
        for debut in range(len(ordre)):
            m = {}
            for t in ordre[debut:debut + FENETRE]:
                if t['id'] in exclus:
                    continue
                for f in formes_du_texte(t, phrase):
                    n = m.setdefault(f, [0, 0])
                    n[0 if issue_comptee(t) == 'adopte' else 1] += 1
            parties.append(';'.join(sorted(f'{f}={a}/{r}' for f, (a, r) in m.items())))
        return '|'.join(parties)
    return signature(lambda t: t['rang']) == signature(
        lambda t: y['rang'] if t['id'] == x['id'] else x['rang'] if t['id'] == y['id'] else t['rang'])


def ecrit(x):
    """Un constat écrit comme dans les cas communs : « sorte|texte|endroit|motif »."""
    return f'{x[0]}|{x[1] or ""}|{x[2] or ""}|{x[3]}'


def registre_du_lot(jour, phrase, precedent=None, premier_jour=None):
    """Le registre d'un lot accepté (`registreDuLot`, sans le verdict) : une ligne par texte du jour, à son rang ; une
    ligne `saute` du registre précédent, au même rang, le reste ; la phrase et le premier jour du réglage. Pour les
    essais : seul le serveur inscrit."""
    entrees = {}
    for t in sorted(jour, key=lambda t: t['rang']):
        avant = (precedent or {}).get('entrees', {}).get(t['id'])
        cle = cle_de_formes(t, phrase)
        garde = avant is not None and avant['rang'] == t['rang'] and avant['cle'] == cle
        entrees[t['id']] = {'id': t['id'], 'rang': t['rang'], 'rangEntree': avant['rangEntree'] if garde else t['rang'],
                            'cle': cle, 'saute': bool(avant and avant['saute'] and avant['rang'] == t['rang'])}
    return {'phraseFixe': phrase, 'premierJour': premier_jour, 'entrees': entrees}


def ecrire_entrees(r):
    """Le fichier du registre, comme `ecrireEntrees` (deux espaces, une fin de ligne) ; `premierJour` obligatoire."""
    if not date_valide(r.get('premierJour')):
        raise ValueError('premierJour : une date valide AAAA-MM-JJ est obligatoire au registre')
    lignes = [dict({'id': e['id'], 'rang': e['rang'], 'rangEntree': e['rangEntree'], 'cle': e['cle']},
                   **({'saute': True} if e['saute'] else {}))
              for e in sorted(r['entrees'].values(), key=lambda e: e['rang'])]
    return json.dumps({'format': FORMAT_ENTREES, 'phraseFixe': r['phraseFixe'], 'premierJour': r['premierJour'],
                       'entrees': lignes},
                      ensure_ascii=False, indent=2) + '\n'


# --- La mesure du vieillissement (D-164 point 5) ---------------------------------------------------------------------

def ecart(a, n):
    """L'écart d'une fenêtre pour une forme (`ecartDeForme`, avec a adoptés sur n) : le tiers de n arrondi au-dessus,
    moins le côté le moins nombreux ; 0 au moins, et 0 sous trois textes (rien n'est exigé)."""
    if n < 3:
        return 0
    return max(0, -(-n // 3) - min(a, n - a))


def ecarts_maximaux(jour, phrase, exclus=frozenset()):
    """`ecartsMaximaux` : {forme: (écart maximal, première fenêtre où il est atteint)}, sur les fenêtres de la mesure
    (D-170 point 3 : [d, d + 27], d de 1 à dernier rang + 7 − 27, comptées sur les seuls rangs écrits ; le dernier rang
    compte un texte sauté), sans les textes `exclus` (sautés). Moins de 21 jours écrits : vide. L'ordre des formes est
    celui du serveur (fenêtre, puis ordre d'apparition), pour l'ordre des notes."""
    jour = [t for t in jour if t['role'] == 'jour']
    jusqua = max([t['rang'] for t in jour], default=0) + JOURS_APRES - FENETRE + 1
    comptes = {}
    for t in jour:
        if t['id'] in exclus:
            continue
        cote = 0 if issue_comptee(t) == 'adopte' else 1
        for f in formes_du_texte(t, phrase):
            for debut in range(max(1, t['rang'] - FENETRE + 1), min(t['rang'], jusqua) + 1):
                n = comptes.setdefault((debut, f), [0, 0])
                n[cote] += 1
    m = {}
    for (d, f), (a, r) in sorted(comptes.items(), key=lambda x: x[0][0]):
        e = ecart(a, a + r)
        if f not in m or e > m[f][0]:
            m[f] = (e, d)
    return m


def mesure_du_vieillissement(jour, formes_de):
    """D-164 point 5, avec les fenêtres de D-170 point 3 : les fenêtres de 28 jours complètes (du jour 1 au dernier
    jour écrit), et celles qui finissent dans les 7 jours après le dernier jour écrit, comptées sur les seuls jours
    écrits, sans texte nouveau. Rend (dernier jour, {sorte: (écart maximal, première fenêtre)},
    [(forme, premier jour, dernier jour, écart)] pour chaque écart d'au moins ECART_GAME_DESIGN)."""
    dernier = max((t['rang'] for t in jour), default=0)
    pire, alertes = {}, []
    for fin in range(FENETRE, dernier + JOURS_APRES + 1):
        deb = fin - FENETRE + 1
        comptes = {}
        for t in jour:
            if deb <= t['rang'] <= fin and issue_comptee(t) is not None:
                for forme in formes_de(t):
                    x = comptes.setdefault(forme, [0, 0])
                    x[0] += issue_comptee(t) == 'adopte'
                    x[1] += 1
        for forme, (a, n) in comptes.items():
            e = ecart(a, n)
            s = sorte_de_forme(forme)
            if s not in pire or e > pire[s][0]:
                pire[s] = (e, (max(deb, 1), fin))
            if e >= ECART_GAME_DESIGN:
                alertes.append((forme, max(deb, 1), fin, e))
    return dernier, pire, alertes
