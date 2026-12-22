"""Construit le lot au format de jeu/textes/FORMAT.md, les fiches lisibles, et passe les contrôles automatiques.

Usage : python3 -I construire.py <source.json> <table.json> <sortie lot.json> <sortie fiches.md> <sortie controles.md>
        [--premier-jour AAAA-MM-JJ ...]

- source.json : les textes, au format de FORMAT.md, avec en plus un champ « _notes » par texte (jamais publié).
- table.json : la table des cases (entrée, jours, réserve) ; sert aux contrôles du lot sur les cases encore à écrire.
Le lot écrit ne contient que les textes rédigés ; les contrôles du lot (C19 à C25) sont passés deux fois :
sur le lot écrit, et sur la table entière (cases rédigées et cases prévues).
C26 et C27 (dates des votes), comme le serveur (controles-textes.ts, controlerLesDatesDImport ; FORMAT.md, C27 ;
D-080) : un vote antérieur au 18 juillet 2024 bloque toujours ; pour chaque premier jour P donné par --premier-jour
(répétable), un vote du jour P ou après bloque (C26), et l'âge se compte depuis le jour où le texte est servi : P plus
son rang pour un texte du jour, P pour un texte d'entrée ou de réserve. Au-delà de 30 mois : « vote de plus de 30 mois »,
clé `vote.date:30-mois` ; sinon au-delà de 18 mois : « vote de plus de 18 mois », clé `vote.date` ; plus de ⌊n/5⌋ votes
de plus de 18 mois (n : tous les textes du lot écrit, ceux de plus de 30 mois compris) : « trop de votes de plus de
18 mois », bloquant. Sans --premier-jour, seule la borne du 18 juillet 2024 est contrôlée, comme le serveur.
Typographie : apostrophe courbe et espaces insécables du compte rendu ramenées à la forme simple (partie 1).
"""
import calendar
import datetime
import hashlib
import json
import re
import sys
import unicodedata
from collections import Counter

TENSIONS = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L']
# Les quatre grandes tensions du lot (D-074 point 5 ; couvrir-les-textes.md, B1), comme le serveur
# (controles-textes.ts, GRANDES_TENSIONS) : elles ne servent qu'au septième texte par commission de C25 (D-074 point 3).
GRANDES_TENSIONS = {'S', 'SR', 'SO', 'EP'}
MOTS_VALEURS = ['sécurité', 'liberté', 'égalité', 'mérite', 'solidarité', 'responsabilité', 'précaution', 'innovation',
                'tradition', 'indépendance', 'souveraineté', 'ouverture', 'état', 'privé', 'marché', 'changement',
                'local', 'national']
NOMS_PROPRES = ["conseil d'état", 'états-unis', "coup d'état"]
CLES_TEXTE = ['id', 'role', 'rang', 'titre', 'lignes', 'tension', 'sens', 'commission', 'auteur', 'vote', 'scrutin',
              'lienScrutin', 'raisons', 'erratum', 'empreinte']
CLES_VOTE = ['objet', 'issue', 'etape', 'date', 'suite', 'rejetDeProcedure']
CLES_RAISON = ['id', 'cote', 'pole', 'texte', 'depute', 'source']
PHRASE_SUPPRESSION = "Cet amendement supprimerait tout l'article qui prévoit ces mesures."
# C27, comme le serveur (controles-textes.ts : DEBUT_DE_L_ASSEMBLEE_ACTUELLE, MOIS_DU_RELEVE, MOIS_AU_PLUS) ; D-080.
DEBUT_DE_L_ASSEMBLEE_ACTUELLE = '2024-07-18'
MOIS_DU_RELEVE = 18
MOIS_AU_PLUS = 30
INVISIBLES = re.compile('[\u00a0\u202f\u2007\u200b\u200c\u200d\u2060\ufeff\u2019\u2018]')


def simple(x):
    """Typographie simple du fichier (partie 1)."""
    if isinstance(x, str):
        x = x.replace('\u2019', "'").replace('\u2018', "'").replace('\u00a0', ' ').replace('\u202f', ' ')
        x = re.sub(r' {2,}', ' ', x).strip()
        return unicodedata.normalize('NFC', x)
    if isinstance(x, list):
        return [simple(v) for v in x]
    if isinstance(x, dict):
        return {k: simple(v) for k, v in x.items()}
    return x


def canonique(o):
    return json.dumps(o, ensure_ascii=False, sort_keys=True, separators=(',', ':'))


def empreinte(t):
    sans = {k: v for k, v in t.items() if k != 'empreinte'}
    return hashlib.sha256(canonique(sans).encode('utf-8')).hexdigest()


def cp(s):
    return len(s)


def attendue(r, sens):
    servi = sens if r['cote'] == 'pour' else 1 - sens
    if r['pole'] == 'aucun':
        return 'pratique'
    return 'attendue' if r['pole'] == servi else 'croisee'


def controles_texte(t, groupes_permis, commissions_permises, pb):
    i = t['id']
    if sorted(t.keys()) != sorted(CLES_TEXTE):
        pb.append(f'C1 {i} : clés {sorted(set(t) ^ set(CLES_TEXTE))}')
    if sorted(t['vote'].keys()) != sorted(CLES_VOTE):
        pb.append(f'C1 {i} : clés du vote')
    for r in t['raisons']:
        if sorted(r.keys()) != sorted(CLES_RAISON):
            pb.append(f"C1 {i} {r['id']} : clés de la raison")
    chaines = [t['titre']] + t['lignes'] + [r['texte'] for r in t['raisons']] + [r['source']['extrait'] for r in t['raisons']]
    for s in chaines:
        if s != unicodedata.normalize('NFC', s) or s != s.strip() or '  ' in s or INVISIBLES.search(s) \
                or any(m in s for m in ('A_ECRIRE', 'TODO', '[', ']')):
            pb.append(f'C2 {i} : chaîne mal formée : {s[:50]}')
    if not re.fullmatch(r'T\d\d', i):
        pb.append(f'C3 {i} : identifiant')
    if sorted(r['id'] for r in t['raisons']) != ['r1', 'r2', 'r3', 'r4']:
        pb.append(f'C3 {i} : r1 à r4')
    if cp(t['titre']) > 60:
        pb.append(f'C5 {i} : titre de {cp(t["titre"])}')
    if len(t['lignes']) != 3:
        pb.append(f'C5 {i} : trois lignes')
    for l in t['lignes']:
        if cp(l) > 90:
            pb.append(f'C5 {i} : ligne de {cp(l)} : {l}')
    for r in t['raisons']:
        if cp(r['texte']) > 110:
            pb.append(f"C5 {i} {r['id']} : raison de {cp(r['texte'])}")
        if cp(r['source']['extrait']) > 600:
            pb.append(f"C5 {i} {r['id']} : extrait de {cp(r['source']['extrait'])}")
        if cp(r['depute']['nom']) > 60:
            pb.append(f'C5 {i} : nom')
        if not r['texte'].endswith(('.', '?', '!')) or r['texte'][0] in '«"' or r['texte'][-2] in '»"':
            pb.append(f"C6 {i} {r['id']} : ponctuation de la raison")
    if t['commission'] is not None and cp(t['commission']) > 400:
        # comme le serveur (controles-textes.ts : 400, la commission n'est jamais affichée ; limite relevée par Back-end
        # le 21 décembre 2026 pour l'arbitrage d, libellé de l'organe en entier)
        pb.append(f'C5 {i} : commission de {cp(t["commission"])}')
    if t['auteur'].get('type') == 'commission' and cp(t['auteur']['libelle']) > 320:
        pb.append(f'C5 {i} : libellé de la commission autrice de {cp(t["auteur"]["libelle"])}')
    if ':' in t['titre']:
        pb.append(f'C6 {i} : deux-points dans le titre')
    sc = t['scrutin']
    if t['lienScrutin'] != f"https://www.assemblee-nationale.fr/dyn/{sc['legislature']}/scrutins/{sc['numero']}":
        pb.append(f'C7 {i} : lien du scrutin')
    for r in t['raisons']:
        if not r['source']['adresse'].startswith('https://www.assemblee-nationale.fr/'):
            pb.append(f"C7 {i} {r['id']} : adresse")
    v = t['vote']
    if t['auteur']['depot'] > v['date']:
        pb.append(f'C8 {i} : dépôt après le vote')
    for r in t['raisons']:
        if r['source']['date'] > v['date']:
            pb.append(f"C8 {i} {r['id']} : séance après le vote")
    ok9 = {
        ('texte', 'adopte'): {'navette', 'definitif'}, ('texte', 'rejete'): {'aucune'},
        ('article', 'adopte'): {'navette', 'aucune'}, ('article', 'rejete'): {'aucune'},
        ('amendement', 'adopte'): {'navette', 'aucune'}, ('amendement', 'rejete'): {'aucune'},
        ('motion', 'rejete'): {'aucune'}, ('resolution', 'adopte'): {'aucune'}, ('resolution', 'rejete'): {'aucune'},
    }
    if v['etape'] not in ok9.get((v['objet'], v['issue']), set()):
        pb.append(f'C9 {i} : combinaison objet/issue/étape')
    # texte_tombe : article rejeté, ou amendement adopté qui fait tomber le texte (arbitrage de l'équipe, FORMAT.md C9)
    if v['suite'] == 'texte_tombe' and not ((v['objet'] == 'article' and v['issue'] == 'rejete')
                                            or (v['objet'] == 'amendement' and v['issue'] == 'adopte')):
        pb.append(f'C9 {i} : suite texte_tombe')
    if v['suite'] == 'texte_tombe' and v['etape'] != 'aucune':
        pb.append(f'C9 {i} : suite texte_tombe sans l\'étape aucune')
    if v['rejetDeProcedure'] and not (v['objet'] == 'motion' and v['issue'] == 'rejete'):
        pb.append(f'C9 {i} : rejet de procédure')
    if empreinte(t) != t['empreinte']:
        pb.append(f'C11 {i} : empreinte')
    if t['tension'] not in TENSIONS or t['sens'] not in (0, 1):
        pb.append(f'C12 {i} : tension ou sens')
    sortes = {c: [attendue(r, t['sens']) for r in t['raisons'] if r['cote'] == c] for c in ('pour', 'contre')}
    if len(sortes['pour']) != 2 or len(sortes['contre']) != 2:
        pb.append(f'C13 {i} : deux pour, deux contre')
    else:
        inat = {c: sum(1 for s in sortes[c] if s != 'attendue') for c in sortes}
        if 'attendue' not in sortes['pour'] or 'attendue' not in sortes['contre'] or inat['pour'] != inat['contre'] or inat['pour'] > 1:
            pb.append(f'C13 {i} : attendues et inattendues {sortes}')
    gr = [r['depute']['groupe'] for r in t['raisons']]
    if len(set(gr)) != 4 or gr.count(None) > 1:
        pb.append(f'C14 {i} : groupes des raisons {gr}')
    for g in gr + ([t['auteur'].get('groupe')] if t['auteur']['type'] in ('depute', 'senateur') else []):
        if g is not None and g not in groupes_permis:
            pb.append(f'C15 {i} : groupe hors liste {g}')
    if t['commission'] is not None and t['commission'] not in commissions_permises:
        pb.append(f'C15 {i} : commission hors liste')
    a_confirmer = []
    for r in t['raisons']:
        prenom = r['depute']['nom'][0].lower()
        voyelle = prenom in 'aeiouyàâéèêëîïôöûüœæ'
        attendu = "d'" if voyelle else 'de'
        if prenom in 'hy':
            a_confirmer.append(f"C16 {r['id']} : élision devant {r['depute']['nom']} ({r['depute']['elision']})")
        elif r['depute']['elision'] != attendu:
            pb.append(f"C16 {i} {r['id']} : élision")
        bas = r['texte'].lower()
        for np in NOMS_PROPRES:
            bas = bas.replace(np, '')
        for m in MOTS_VALEURS:
            if re.search(r'\b' + m + r's?\b', bas):
                a_confirmer.append(f"C17 {r['id']} : mot « {m} »")
    for l in [t['titre']] + t['lignes']:
        for m in re.findall(r"\b(France|français\w*|europ\w*|Europe|Espagne|étranger\w*|Corse|corse\w*)\b", l, re.I):
            a_confirmer.append(f'C18 : « {m} » dans « {l[:40]}… »')
    return a_confirmer


def empreinte_des_sept(ids):
    """C25 : l'empreinte des sept textes d'une commission dans une fenêtre, qui entre dans la clé du septième texte,
    comme le serveur (controles-textes.ts, empreinteDesSept) : les huit premiers caractères du SHA-256 de leurs
    identifiants triés, joints par des virgules (« T04,T09,… »)."""
    return hashlib.sha256(','.join(sorted(ids)).encode('utf-8')).hexdigest()[:8]


def mois_avant(date, mois):
    """La date `mois` mois avant `date` (le dernier jour du mois s'il n'existe pas), comme moisAvant du serveur."""
    a, m, j = map(int, date.split('-'))
    total = a * 12 + (m - 1) - mois
    annee, m0 = divmod(total, 12)
    return f'{annee:04d}-{m0 + 1:02d}-{min(j, calendar.monthrange(annee, m0 + 1)[1]):02d}'


def jour_du_service(t, premier_jour):
    """Le jour où un texte est servi, comme jourDuService du serveur : P + rang pour un texte du jour, P sinon."""
    if t['role'] != 'jour':
        return premier_jour
    return (datetime.date.fromisoformat(premier_jour) + datetime.timedelta(days=t['rang'])).isoformat()


def controles_dates(textes, premiers_jours, pb, conf):
    """C26 et C27, comme controlerLesDatesDImport du serveur, pour chaque premier jour donné."""
    for t in textes:
        if t['vote']['date'] < DEBUT_DE_L_ASSEMBLEE_ACTUELLE:
            pb.append(f"C27 {t['id']} : vote avant l’Assemblée actuelle ({t['vote']['date']})")
    for p in premiers_jours:
        anciens = []
        for t in textes:
            v, e8 = t['vote']['date'], t['empreinte'][:8]
            if v >= p:
                pb.append(f"C26 (premier jour {p}) {t['id']} : vote après le premier jour ({v})")
            service = jour_du_service(t, p)
            ancien = v < mois_avant(service, MOIS_DU_RELEVE)
            if ancien:
                anciens.append(t['id'])
            if v < mois_avant(service, MOIS_AU_PLUS):
                conf.append(f"C27 (premier jour {p}) {t['id']} : vote de plus de 30 mois (vote du {v}, servi le {service}) "
                            f"[clé C27:{t['id']}:{e8}:vote.date:30-mois]")
            elif ancien:
                conf.append(f"C27 (premier jour {p}) {t['id']} : vote de plus de 18 mois (vote du {v}, servi le {service}) "
                            f"[clé C27:{t['id']}:{e8}:vote.date]")
        plafond = len(textes) // 5
        if len(anciens) > plafond:
            pb.append(f"C27 (premier jour {p}) : trop de votes de plus de 18 mois ({len(anciens)}, plafond {plafond} : "
                      f"{', '.join(anciens)}) [clé C27:lot:-:plus-de-18-mois:{len(anciens)}:plafond:{plafond}]")
        else:
            conf.append(f"C27 (premier jour {p}) : {len(anciens)} vote(s) de plus de 18 mois avant leur service sur "
                        f"{len(textes)} textes, plafond {plafond} ({', '.join(anciens) or 'aucun'})")


def fenetres(seq, n):
    return [seq[k:k + n] for k in range(0, max(1, len(seq) - n + 1))] if len(seq) >= n else [seq]


def controles_lot(cases, pb, quoi):
    """cases : liste ordonnée de dictionnaires (role, rang, tension, sens, issue, commission, forme, groupes)."""
    entree = [c for c in cases if c['role'] == 'entree']
    jours = sorted([c for c in cases if c['role'] == 'jour'], key=lambda c: c['rang'])
    if len(entree) == 3:
        if len({c['tension'] for c in entree}) != 3:
            pb.append(f'C19 ({quoi}) : tensions d\'entrée')
        if not any(c['issue'] == 'rejete' and not c.get('procedure') for c in entree):
            pb.append(f'C19 ({quoi}) : aucun rejet à l\'entrée')
    rej = [1 if c['issue'] == 'rejete' and not c.get('procedure') else 0 for c in jours]
    if len(jours) >= 28:
        for k, f in enumerate(fenetres(rej, 28)):
            if not 10 <= sum(f) <= 18:
                pb.append(f'C20 ({quoi}) : fenêtre {k + 1}-{k + 28} : {sum(f)} rejets')
    # C21, comme le serveur (controles-textes.ts) : premier mot du titre, objet du vote (« objet:… » : arbitrage de
    # l'équipe, D-073 point 9, 20 décembre 2026), et en plus la phrase fixe de suppression ; fenêtres glissantes de
    # 28 textes du jour, le lot entier s'il est plus court ; les rejets de procédure n'entrent dans aucun compte.
    for k, f in enumerate(fenetres(jours, 28)):
        cpt = Counter()
        ado = Counter()
        for c in f:
            if c.get('procedure'):
                continue
            for fo in c.get('formes', []):
                cpt[fo] += 1
                ado[fo] += 1 if c['issue'] == 'adopte' else 0
        for fo, n in cpt.items():
            if n >= 3 and not (n / 3 <= ado[fo] <= 2 * n / 3):
                pb.append(f'C21 ({quoi}) : forme « {fo} » fenêtre {k + 1} : {ado[fo]} adoptés sur {n}')
    a_confirmer_c23 = []
    # C23 : sens par tension, fenêtres de 56 textes du jour
    for k, f in enumerate(fenetres(jours, 56)):
        par = {}
        for c in f:
            if c['tension'] in TENSIONS and c['sens'] in (0, 1):
                par.setdefault(c['tension'], [0, 0])[c['sens']] += 1
        for t, (z, u) in par.items():
            if abs(z - u) <= 1:
                continue
            if t == 'T' and z <= u and z / (z + u) >= 0.25:
                continue
            # un lot écrit plus court que la fenêtre (56 jours) ne se juge pas encore : relevé, sans bloquer
            (pb if len(jours) >= 56 or quoi != 'lot écrit' else a_confirmer_c23).append(
                f'C23 ({quoi}) : fenêtre {k + 1} tension {t} : {z} sens 0, {u} sens 1')
    # C24 : répartition des tensions, jamais deux jours de suite
    n = len(jours)
    cpt = Counter(c['tension'] for c in jours)
    bas, haut = n // 8 - 1, -(-n // 8) + 1
    a_confirmer = list(a_confirmer_c23)
    for t in TENSIONS:
        if not bas <= cpt.get(t, 0) <= haut:
            a_confirmer.append(f'C24 ({quoi}) : tension {t} : {cpt.get(t, 0)} textes (attendu {bas} à {haut})')
    for a, b in zip(jours, jours[1:]):
        if a['tension'] == b['tension']:
            pb.append(f"C24 ({quoi}) : même tension jours {a['rang']} et {b['rang']}")
    # C25 : commission, six au plus par fenêtre de 28 textes du jour, entrée avec la première ; null à part.
    # D-074 point 3 (décision du porteur, 21 décembre 2026), comme le serveur : un septième texte par commission dans
    # une fenêtre, seulement si le plafond de six bloque une des quatre grandes tensions. Sept avec au moins un texte
    # d'une grande tension : à confirmer (Contenu désigne le septième dans confirmations.json, la clé est donnée par
    # controle-textes.ts) ; sept sans grande tension, ou huit et plus : bloquant ; aucune exception pour les
    # résolutions sans commission (lecture de Back-end, FORMAT.md partie 10, à confirmer par Contenu).
    # La clé couvre les sept textes (empreinte_des_sept) : un groupe de sept par ligne, les fenêtres qui comptent les
    # mêmes sept ensemble ; un autre groupe de sept, même avec le même texte désigné, redemande la désignation.
    septiemes = {}
    for k in range(0, max(1, n - 27)):
        f = jours[k:k + 28] + (entree if k == 0 else [])
        par = {}
        for c in f:
            par.setdefault(c['commission'], []).append(c)
        for com, cs in par.items():
            m = len(cs)
            if m <= 6:
                continue
            possibles = [c for c in cs if c['tension'] in GRANDES_TENSIONS]
            if m == 7 and com is not None and possibles:
                noms = tuple(sorted(c.get('id') or f"{c['role']} {c['rang']}" for c in cs))
                s = septiemes.setdefault((com, noms), {'fenetres': [], 'possibles': {}})
                s['fenetres'].append(k + 1)
                for c in possibles:
                    s['possibles'][c.get('id') or f"{c['role']} {c['rang']}"] = c['tension']
                continue
            pb.append(f"C25 ({quoi}) : {com or '(résolution, sans commission)'} : {m} dans la fenêtre {k + 1}"
                      + (' (un huitième texte ne passe jamais, D-074 point 3)' if m >= 8 and com is not None else ''))
    for (com, noms), s in septiemes.items():
        sept = (f'empreinte des sept {empreinte_des_sept(noms)}' if all(re.fullmatch(r'T\d\d', x) for x in noms)
                else 'des cases encore à écrire parmi les sept')
        a_confirmer.append(f"C25 ({quoi}) : {com} : 7 dans les fenêtres {', '.join(map(str, s['fenetres']))} ({sept}) ; "
                           f"septième texte permis seulement sur une grande tension (D-074 point 3), à désigner dans "
                           f"confirmations.json (clé donnée par controle-textes.ts, valable pour ces sept textes seulement), "
                           f"et seulement si la commission ne peut pas revenir à six dans cette fenêtre (FORMAT.md, C25) : "
                           f"textes possibles " + ', '.join(f'{i} ({t})' for i, t in s['possibles'].items()))
    return a_confirmer


def main(chemin_source, chemin_table, sortie_lot, sortie_fiches, sortie_controles, premiers_jours=()):
    with open(chemin_source, encoding='utf-8') as f:
        src = simple(json.load(f))
    with open(chemin_table, encoding='utf-8') as f:
        table = json.load(f)
    notes = {}
    textes = []
    for t in src['textes']:
        notes[t['id']] = t.pop('_notes', {})
        t['empreinte'] = ''
        t['empreinte'] = empreinte(t)
        textes.append(t)
    groupes_utilises = {r['depute']['groupe'] for t in textes for r in t['raisons']} | \
        {t['auteur'].get('groupe') for t in textes if t['auteur']['type'] in ('depute', 'senateur')}
    groupes = [g for g in src['groupes'] if g['libelle'] in groupes_utilises]
    coms_utilisees = {t['commission'] for t in textes}
    commissions = [c for c in src['commissions'] if c['libelle'] in coms_utilisees]
    lot = {'format': 'elenchos-textes/1', 'lot': src['lot'], 'groupes': groupes, 'commissions': commissions, 'textes': textes}
    pb, conf = [], []
    gp = {g['libelle'] for g in groupes}
    cm = {c['libelle'] for c in commissions}
    ids = Counter(t['id'] for t in textes)
    for i, n in ids.items():
        if n > 1:
            pb.append(f'C3 : identifiant {i} en double')
    scs = Counter((t['scrutin']['legislature'], t['scrutin']['numero']) for t in textes)
    for s, n in scs.items():
        if n > 1:
            pb.append(f'C10 : scrutin {s} en double')
    if len({t['titre'] for t in textes}) != len(textes):
        pb.append('C10 : titres en double')
    for t in textes:
        for c in controles_texte(t, gp, cm, pb):
            conf.append(f"{t['id']} {c}")
        # A.7, point 14 : seulement pour un amendement de suppression d'un article entier ; une fiche qui retire une
        # partie d'article le dit par sa note « Ligne 3 hors phrase fixe ».
        if t['vote']['objet'] == 'amendement' and t['titre'].startswith('Supprimer') and t['lignes'][2] != PHRASE_SUPPRESSION \
                and 'Ligne 3 hors phrase fixe' not in notes.get(t['id'], {}):
            pb.append(f"A.7-14 {t['id']} : phrase fixe de la ligne 3")
    # C4 et C29 sur le lot écrit
    roles = Counter(t['role'] for t in textes)
    conf.append(f"C4 (lot écrit) : {roles.get('entree', 0)} d'entrée, {roles.get('jour', 0)} du jour, {roles.get('reserve', 0)} de réserve ; le lot complet demande 3, au moins 56, au moins 3")
    for role in ('entree', 'jour', 'reserve'):
        rangs = sorted(t['rang'] for t in textes if t['role'] == role)
        if rangs and rangs != list(range(1, len(rangs) + 1)):
            pb.append(f'C3 : rangs non contigus pour {role} : {rangs}')
    # C22 : égalité entre groupes, sur entrée et jours du lot écrit (les 11 groupes de la législature)
    cpt = Counter(r['depute']['groupe'] for t in textes if t['role'] in ('entree', 'jour') for r in t['raisons'] if r['depute']['groupe'])
    tous = table['groupesLegislature']
    total = sum(cpt.values())
    part = total / len(tous)
    hors = {g: cpt.get(g, 0) for g in tous if not 2 * part / 3 <= cpt.get(g, 0) <= 4 * part / 3}
    conf.append(f'C22 (lot écrit, {total} raisons, part égale {part:.1f}, bornes {2 * part / 3:.1f} à {4 * part / 3:.1f}) : ' +
                ', '.join(f'{g} {cpt.get(g, 0)}' for g in tous) + (f' ; hors bornes : {hors}' if hors else ' ; tous dans les bornes'))

    def forme_de(t):
        f = [t['titre'].split()[0], 'objet:' + t['vote']['objet']]
        if PHRASE_SUPPRESSION in t['lignes']:
            f.append('ligne fixe de suppression')
        return f

    cases_ecrites = [{'id': t['id'], 'role': t['role'], 'rang': t['rang'], 'tension': t['tension'], 'sens': t['sens'],
                      'issue': t['vote']['issue'], 'procedure': t['vote']['rejetDeProcedure'],
                      'commission': t['commission'], 'formes': forme_de(t)} for t in textes]
    conf += controles_lot(cases_ecrites, pb, 'lot écrit')
    controles_dates(textes, premiers_jours, pb, conf)
    # Orateurs (arbitrage de l'équipe, D-073 point 8) : un même député ne porte pas de raison deux jours de suite,
    # et au plus trois raisons dans tout le lot (entrée, jours et réserve).
    par_jour = {t['rang']: {r['depute']['nom'] for r in t['raisons']} for t in textes if t['role'] == 'jour'}
    for k in sorted(par_jour):
        if k + 1 in par_jour:
            for nom in sorted(par_jour[k] & par_jour[k + 1]):
                pb.append(f'Orateurs : {nom} porte une raison aux jours {k} et {k + 1}')
    for nom, m in Counter(r['depute']['nom'] for t in textes for r in t['raisons']).items():
        if m > 3:
            pb.append(f'Orateurs : {nom} porte {m} raisons (trois au plus)')
    multi = Counter(r['depute']['nom'] for t in textes for r in t['raisons'])
    conf.append('Orateurs à deux ou trois raisons : ' + (', '.join(f'{n} {m}' for n, m in sorted(multi.items()) if m >= 2) or 'aucun'))
    ecrits = {(t['role'], t['rang']): c for t, c in zip(textes, cases_ecrites)}
    cases_table = []
    for c in table['cases']:
        cases_table.append(ecrits.get((c['role'], c['rang'])) or c)
    conf += controles_lot(cases_table, pb, 'table entière')
    with open(sortie_lot, 'w', encoding='utf-8') as f:
        json.dump(lot, f, ensure_ascii=False, indent=2)
        f.write('\n')
    # fiches lisibles
    L = ['# Fiches des textes rédigés', '', f"*Produit par `outils/construire.py` depuis `source/lot-source.json`. Lot « {src['lot']['nom']} », état {src['lot']['etat']}. Ne pas modifier à la main.*", '']
    for t in textes:
        v = t['vote']
        a = t['auteur']
        aut = 'Gouvernement' if a['type'] == 'gouvernement' else (a.get('libelle') or f"{a['nom']}, {a.get('groupe') or 'sans groupe'}")
        L += [f"## {t['id']} · {t['role']} {t['rang']} · {t['titre']}", '',
              f"- Tension {t['tension']}, sens {t['sens']} · commission : {t['commission'] or 'aucune (résolution)'}",
              f"- Objet du vote : {v['objet']} · {v['issue']} · étape {v['etape']} · le {v['date']} · suite {v['suite']} · scrutin {t['scrutin']['numero']} ({t['lienScrutin']})",
              f"- Auteur : {aut} au dépôt ({a['depot']})", '']
        L += [f'> {l}' for l in t['lignes']] + ['']
        for r in sorted(t['raisons'], key=lambda r: r['id']):
            d = r['depute']
            L += [f"- **{r['id']}** · {r['cote']} · pôle {r['pole']} ({attendue(r, t['sens'])}) · {d['nom']} ({d['groupe'] or 'sans groupe'}, élision « {d['elision']} ») : {r['texte']}",
                  f"  - Extrait ({r['source']['date']}, {r['source']['adresse']}) : « {r['source']['extrait']} »"]
        n = notes.get(t['id']) or {}
        if n:
            L += ['', '**Notes et doutes**']
            for k, val in n.items():
                L.append(f'- {k} : {val}')
        L += ['', f"Empreinte : `{t['empreinte']}`", '']
    with open(sortie_fiches, 'w', encoding='utf-8') as f:
        f.write('\n'.join(L))
    C = ['# Contrôles automatiques (FORMAT.md, partie 7)', '',
         f'Lot écrit : {len(textes)} textes. Table : {len(table["cases"])} cases.', '',
         '## Bloquants', ''] + ([f'- {p}' for p in pb] or ['- aucun']) + ['', '## À confirmer par Contenu', ''] + [f'- {c}' for c in conf]
    with open(sortie_controles, 'w', encoding='utf-8') as f:
        f.write('\n'.join(C) + '\n')
    print(f'{len(textes)} textes ; {len(pb)} bloquants ; {len(conf)} à confirmer')
    for p in pb:
        print('  BLOQUANT', p)


if __name__ == '__main__':
    reste = sys.argv[6:]
    if len(reste) % 2 or any(r != '--premier-jour' for r in reste[::2]):
        sys.exit('arguments en trop : seul --premier-jour AAAA-MM-JJ (répétable) suit les cinq chemins')
    premiers = reste[1::2]
    for p in premiers:
        datetime.date.fromisoformat(p)
    main(*sys.argv[1:6], premiers_jours=premiers)
