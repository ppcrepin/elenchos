"""Le registre des entrées et le jugement des formes à l'entrée (C21 ; D-162, précisée par D-164), pour les outils de
Contenu. C'est le seul endroit où ces outils lisent le registre : construire.py et planifier.py chargent ce fichier.

Calqué sur le serveur (jeu/src/serveur/controles-textes.ts) : `lire_entrees` est `lireEntrees`, `cle_de_formes` est
`cleDeFormes`, `porte_phrase_fixe` est `portePhraseFixe`, `entree_passe` est `entreePasse`, `juger_les_entrees` est
`jugerLesEntrees`, `formes_hors_bornes` est `formesHorsBornes`, `c21` est la partie C21 de `controlerLeLot`, et
`registre_du_lot` est `registreDuLot` (sans le verdict). Les constats ont la forme du serveur (sorte, texte, endroit,
motif) ; les cas communs du serveur (jeu/tests/socle/c21-cas-communs.json) les vérifient : cas_communs.py.

Le registre (`entrees.json`, à côté du lot ; FORMAT.md, partie 7) : {"format": "elenchos-entrees/1", "phraseFixe":
<chaîne non vide, ou null>, "entrees": [{"id": "T12", "rang": 9, "cle": "<8 hexa>"(, "saute": true)}]}. Il est écrit par
l'outil du serveur (`--inscrire-entrees`), jamais par Contenu. Un texte du jour est, au moment du contrôle : sauté (sa
ligne porte `saute` à son rang), servi (son jour est ouvert), entré (même rang, même clé), ou il entre et il est jugé
pour chaque forme qu'il porte (aucune pour un rejet de procédure).

Les minuscules du premier mot : le serveur prend `toLowerCase` (JavaScript), ces outils `lower()` (Python). Les deux
diffèrent sur quelques lettres récentes d'Unicode (vérifié le 26 décembre 2026 : Node 22, Unicode 17, contre Python
3.13, Unicode 15.1 : 55 lettres, toutes hors de l'alphabet latin). `premier_mot_sur` dit si un premier mot ne contient
que des caractères où les deux s'accordent (latin, de U+0000 à U+024F et de U+1E00 à U+1EFF) ; sinon la clé de formes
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
# D-164 point 5 : on revient vers Game design dès un écart de deux textes, sur une fenêtre, pour une forme.
ECART_GAME_DESIGN = 2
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
    """Le registre lu dans `octets`, comme `lireEntrees` : {'phraseFixe': str | None, 'entrees': {id: ligne}}, les lignes
    ({'id', 'rang', 'cle', 'saute'}) dans l'ordre du fichier ; None s'il est illisible (pas du JSON en UTF-8, un autre
    format, une clé manquante ou en trop, une phrase vide, un identifiant mal formé, un rang qui n'est pas un entier
    positif, une clé qui n'a pas huit chiffres hexadécimaux, `saute` autre que true, un identifiant ou un rang en double)."""
    try:
        texte = bytes(octets).decode('utf-8')
        if texte.startswith('\ufeff'):  # TextDecoder retire la marque d'ordre en tête
            texte = texte[1:]
        v = json.loads(texte, parse_constant=_refus_constante)
    except (UnicodeDecodeError, ValueError):
        return None
    if not isinstance(v, dict) or sorted(v) != ['entrees', 'format', 'phraseFixe'] or v['format'] != FORMAT_ENTREES \
            or not isinstance(v['entrees'], list):
        return None
    phrase = v['phraseFixe']
    if phrase is not None and (not isinstance(phrase, str) or nfc(phrase) == ''):
        return None
    entrees, rangs = {}, set()
    for e in v['entrees']:
        if not isinstance(e, dict) or sorted(e) not in (['cle', 'id', 'rang'], ['cle', 'id', 'rang', 'saute']):
            return None
        i, rang, cle = e['id'], e['rang'], e['cle']
        # Un rang est un entier sûr de JavaScript : 9, 9.0 ou 9e0 (JSON.parse rend le même nombre), jamais true.
        if isinstance(rang, float) and rang.is_integer():
            rang = int(rang)
        if not isinstance(i, str) or not _ID.fullmatch(i) or isinstance(rang, bool) or not isinstance(rang, int) \
                or not 1 <= rang <= _ENTIER_SUR or not isinstance(cle, str) or not _CLE.fullmatch(cle) \
                or ('saute' in e and e['saute'] is not True):
            return None
        if i in entrees or rang in rangs:
            return None
        entrees[i] = {'id': i, 'rang': rang, 'cle': cle, 'saute': e.get('saute') is True}
        rangs.add(rang)
    return {'phraseFixe': None if phrase is None else nfc(phrase), 'entrees': entrees}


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
    """Vrai si les minuscules du premier mot sont les mêmes en JavaScript et en Python (voir en tête du fichier)."""
    return all(ord(c) < 0x250 or 0x1E00 <= ord(c) <= 0x1EFF for c in titre.split(' ')[0])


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


def fenetres_refusees(suite, p, formes, compte, adopte):
    """Les formes `formes` de l'élément de position p de `suite` (ordonnée par rang), qui entre : pour chacune, le
    premier début (position) de fenêtre de 28 rangs contenant p qui ne passe pas, ou rien. Chaque fenêtre compte les
    éléments q ≠ p pour lesquels compte(q) est vrai, d'après leur forme (`suite[q]['formes']`) et leur issue
    (`suite[q]['adopte']`). Rend [(forme, début), …], une fois par forme, dans l'ordre des formes."""
    refus = []
    for forme in formes:
        for debut in range(max(0, p - FENETRE + 1), p + 1):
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


def juger_les_entrees(jour, registre, premier_jour=None, jour_de_jeu_import=None, lectures=None, place=None):
    """`jugerLesEntrees` : les constats de C21 avec le registre, [(sorte, texte ou None, endroit, motif)], dans l'ordre
    du serveur. `jour` : les textes du jour, par rang."""
    lectures = lectures or LECTURES_PAR_DEFAUT
    phrase = registre['phraseFixe']
    pj = premier_jour if premier_jour and date_valide(premier_jour) else None
    jj = jour_de_jeu_import if pj is not None and jour_de_jeu_import and date_valide(jour_de_jeu_import) else None

    def ouvert(t):
        return jj is not None and pj is not None and jour_de_jeu_du_rang(pj, t['rang']) <= jj

    c = []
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
            if jj is not None and not ouvert(t):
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
        if not formes[t['id']]:
            continue
        if e is not None:
            ou = 'entrees:cle' if e['rang'] == t['rang'] else 'entrees:rang'
            if lectures['entreeChangee'] == 'bloquee':
                c.append(('bloquant', t['id'], ou, 'entrée changée'))
                comptes.add(t['id'])
                continue
            c.append(('note', t['id'], ou, 'entrée rejugée'))
        entrants.append(t)
    suite = [{'formes': formes[t['id']], 'adopte': issue_comptee(t) == 'adopte'} for t in jour]
    position = {t['id']: i for i, t in enumerate(jour)}
    for x in entrants:
        for forme, debut in fenetres_refusees(suite, position[x['id']], formes[x['id']],
                                              lambda q: jour[q]['id'] in comptes, issue_comptee(x) == 'adopte'):
            c.append(('bloquant', x['id'], f'{sorte_de_forme(forme)}:fenetre:{debut + 1}', 'forme qui annonce le vote'))
        comptes.add(x['id'])
    entrent = {t['id'] for t in entrants}
    vieillies = set()
    for forme, fenetre, textes in formes_hors_bornes(jour, lambda t: [] if t['id'] in sautes else formes[t['id']], place):
        if forme in vieillies or any(t['id'] in entrent and forme in formes[t['id']] for t in textes):
            continue
        vieillies.add(forme)
        c.append(('note', None, f'{sorte_de_forme(forme)}:fenetre:{fenetre}', 'forme vieillie'))
    return c


def c21(jour, registre, premier_jour=None, jour_de_jeu_import=None, lectures=None, place=None):
    """La partie C21 du contrôle du serveur : avec un registre lisible, `juger_les_entrees` ; illisible (None), une note
    et la règle sur le lot entier ; absent (ABSENT), la règle sur le lot entier (premier mot du titre, objet du vote)."""
    c = []
    if registre is None:
        c.append(('note', None, 'entrees', 'registre des entrées illisible'))
    if registre not in (None, ABSENT):
        return c + juger_les_entrees(jour, registre, premier_jour, jour_de_jeu_import, lectures, place)
    vues = set()
    for forme, fenetre, _ in formes_hors_bornes(jour, lambda t: formes_du_texte(t, None), place):
        if forme in vues:
            continue
        vues.add(forme)
        c.append(('bloquant', None, f'{sorte_de_forme(forme)}:fenetre:{fenetre}', 'forme qui annonce le vote'))
    return c


def ecrit(x):
    """Un constat écrit comme dans les cas communs : « sorte|texte|endroit|motif »."""
    return f'{x[0]}|{x[1] or ""}|{x[2] or ""}|{x[3]}'


def registre_du_lot(jour, phrase, precedent=None):
    """Le registre d'un lot accepté (`registreDuLot`, sans le verdict) : une ligne par texte du jour, à son rang ; une
    ligne `saute` du registre précédent, au même rang, le reste. Pour les essais : seul le serveur inscrit."""
    entrees = {}
    for t in sorted(jour, key=lambda t: t['rang']):
        avant = (precedent or {}).get('entrees', {}).get(t['id'])
        entrees[t['id']] = {'id': t['id'], 'rang': t['rang'], 'cle': cle_de_formes(t, phrase),
                            'saute': bool(avant and avant['saute'] and avant['rang'] == t['rang'])}
    return {'phraseFixe': phrase, 'entrees': entrees}


def ecrire_entrees(r):
    """Le fichier du registre, comme `ecrireEntrees` (deux espaces, une fin de ligne)."""
    lignes = [dict({'id': e['id'], 'rang': e['rang'], 'cle': e['cle']}, **({'saute': True} if e['saute'] else {}))
              for e in sorted(r['entrees'].values(), key=lambda e: e['rang'])]
    return json.dumps({'format': FORMAT_ENTREES, 'phraseFixe': r['phraseFixe'], 'entrees': lignes},
                      ensure_ascii=False, indent=2) + '\n'


# --- La mesure du vieillissement (D-164 point 5) ---------------------------------------------------------------------

def ecart(a, n):
    """L'écart d'une fenêtre pour une forme : le tiers de n arrondi au-dessus, moins le côté le moins nombreux ; 0 au
    moins."""
    return max(0, -(-n // 3) - min(a, n - a))


def mesure_du_vieillissement(jour, formes_de):
    """D-164 point 5 : les fenêtres de 28 jours qui finissent dans les 27 jours après le dernier jour écrit, comptées
    sur les seuls jours écrits, sans texte nouveau. Rend (dernier jour, {sorte: (écart maximal, première fenêtre)},
    [(forme, premier jour, dernier jour, écart)] pour chaque écart d'au moins ECART_GAME_DESIGN)."""
    dernier = max((t['rang'] for t in jour), default=0)
    pire, alertes = {}, []
    for fin in range(dernier + 1, dernier + FENETRE):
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
