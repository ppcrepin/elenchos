"""Construit le lot au format de jeu/textes/FORMAT.md, les fiches lisibles, et passe les contrôles automatiques.

Usage : python3 -I construire.py <source.json> <table.json> <sortie lot.json> <sortie fiches.md> <sortie controles.md>
        [--premier-jour AAAA-MM-JJ ...] [--entree Tnn ...]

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

La phrase fixe de suppression (D-155 point 1, 26 décembre 2026) reste une forme, mais elle ne bloque jamais un texte
qui ne la porte pas, et n'est plus jugée fenêtre par fenêtre sur tout le lot. Un texte du jour qui la porte est jugé
une fois, à son entrée : pour chaque fenêtre de 28 jours qui contient son jour, y compris celles qui finissent après le
dernier jour écrit, comptées sur les seuls jours écrits (D-159 point 2), avec lui moins de trois textes à phrase, rien
n'est exigé ; avec lui au moins un tiers d'adoptés et un tiers de rejetés, la fenêtre passe ;
sinon elle ne passe que si la part du côté qui manque est plus haute avec lui que sans lui (en entiers). La mémoire des
entrées est le registre `phrase-fixe.json`, à côté de la source : un texte inscrit n'est jamais rejugé ; un texte à
phrase qui n'y est pas est jugé, et `--entree Tnn` l'inscrit s'il passe (sans `--entree`, il bloque, pour que
l'inscription se fasse à l'entrée et jamais plus tard). Un inscrit retiré, privé de la phrase, d'une autre issue ou
déplacé bloque : un décalage d'un rang suit D-097 point 3, tout autre déplacement et tout retrait repassent par Game
design ; le registre est mis à jour à la main après l'avis, avec sa référence. Deux exceptions (D-159) : un texte de
réserve qui devient texte du jour est une entrée, jugée comme les autres ; l'échange de deux textes du jour identiques
sur tout ce que les outils comptent (premier mot du titre, objet, phrase, issue, rejet de procédure, tension, sens,
commission) ne déplace aucun compte, dans aucune fenêtre : il passe, le registre suit, et la ligne « échange » des
contrôles à confirmer est à signaler à Game design. Sur la table entière, une case prévue
qui porte la phrase est jugée comme si elle entrait à son jour, les cases prévues étant écrites dans l'ordre des jours.
Le vieillissement (D-155 point 4) est relevé : les 27 fenêtres qui suivent le dernier jour écrit, sans nouveau texte à
phrase. Les autres formes (premier mot du titre, objet du vote) gardent la règle de toute fenêtre, comme le serveur.
"""
import calendar
import datetime
import hashlib
import json
import os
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
# D-155 point 1 : le nom de la forme, et le registre des textes à phrase déjà entrés (à côté de la source).
FORME_PHRASE = 'ligne fixe de suppression'
NOM_REGISTRE = 'phrase-fixe.json'
FENETRE = 28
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
    # l'équipe, D-073 point 9, 20 décembre 2026) ; fenêtres glissantes de 28 textes du jour, le lot entier s'il est
    # plus court ; les rejets de procédure n'entrent dans aucun compte. La phrase fixe de suppression n'est pas jugée
    # ici, mais texte par texte à son entrée (D-155 point 1 : controles_phrase et controles_phrase_table).
    for k, f in enumerate(fenetres(jours, 28)):
        cpt = Counter()
        ado = Counter()
        for c in f:
            if c.get('procedure'):
                continue
            for fo in c.get('formes', []):
                if fo == FORME_PHRASE:
                    continue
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


def fenetres_du_jour(d):
    """Les fenêtres de 28 jours (premier jour, dernier jour) qui contiennent le jour d, y compris celles qui finissent
    après le dernier jour écrit : on les compte sur les seuls jours écrits (D-155 point 1, lecture de D-159 point 2)."""
    return [(k, k + FENETRE - 1) for k in range(max(1, d - FENETRE + 1), d + 1)]


def compter_phrase(phrases, deb, fin, sauf=None):
    """phrases : {rang: issue} des textes du jour à phrase. Rend (adoptés, textes) entre deb et fin, sans le rang `sauf`."""
    a = n = 0
    for r, issue in phrases.items():
        if deb <= r <= fin and r != sauf:
            n += 1
            a += issue == 'adopte'
    return a, n


def juger_phrase(phrases, d, longueur, jours_de='jours écrits'):
    """D-155 point 1 : le texte à phrase du jour d (dans `phrases`) entre ; `longueur` est le dernier jour compté (le
    dernier jour écrit, ou la case jugée sur la table). Chaque fenêtre qui contient d est jugée, y compris celles qui
    finissent après `longueur`, comptées sur les jours jusqu'à `longueur` (D-159 point 2).
    Rend (une ligne par fenêtre jugée, les lignes des fenêtres qui ne passent pas)."""
    lignes, refus = [], []
    for deb, fin in fenetres_du_jour(d):
        a1, n1 = compter_phrase(phrases, deb, fin)
        a0, n0 = compter_phrase(phrases, deb, fin, sauf=d)
        if n1 < 3:
            verdict = 'moins de trois, rien n’est exigé'
        elif 3 * a1 >= n1 and 3 * (n1 - a1) >= n1:
            verdict = 'dans les bornes'
        else:
            # le côté qui manque est celui qui reste sous le tiers avec lui (avec trois textes ou plus, un seul le peut) ;
            # « plus haute avec lui » : x1 / n1 > x0 / n0, comparé en entiers (n0 ≥ 2 dès que n1 ≥ 3)
            x1, x0 = (a1, a0) if 3 * a1 < n1 else (n1 - a1, n0 - a0)
            verdict = 'hors des bornes, le côté qui manque monte' if x1 * n0 > x0 * n1 else 'REFUS'
        borne = f' ({jours_de} jusqu’au {longueur})' if fin > longueur else ''
        ligne = f"fenêtre {deb}-{fin}{borne} : sans lui {a0} adopté{'s' if a0 > 1 else ''} sur {n0}, avec lui {a1} sur {n1} ({verdict})"
        lignes.append(ligne)
        if verdict == 'REFUS':
            refus.append(ligne)
    return lignes, refus


def pire_fenetre(phrases, longueur):
    """La fenêtre complète où la phrase est la plus loin de l'équilibre (plus faible part du côté le moins nombreux,
    dès trois textes à phrase) : (premier jour, dernier jour, adoptés, textes), ou None."""
    pire = None
    for k in range(1, max(1, longueur - FENETRE + 1) + 1):
        deb, fin = (k, k + FENETRE - 1) if longueur >= FENETRE else (1, longueur)
        a, n = compter_phrase(phrases, deb, fin)
        if n < 3:
            continue
        m = min(a, n - a)
        if pire is None or m * pire[3] < min(pire[2], pire[3] - pire[2]) * n:
            pire = (deb, fin, a, n)
    return pire


def porte_phrase(t):
    return PHRASE_SUPPRESSION in t['lignes'] and not t['vote']['rejetDeProcedure']


def controles_phrase(textes, chemin_registre, entrees, pb, conf):
    """D-155 points 1 et 4, sur le lot écrit. Rend le registre à écrire (inscriptions de --entree), ou None."""
    if not os.path.exists(chemin_registre):
        pb.append(f'Phrase fixe (D-155) : registre absent ({NOM_REGISTRE}, à côté de la source) ; aucun texte à phrase jugé')
        return None
    with open(chemin_registre, encoding='utf-8') as f:
        registre = json.load(f)
    jours = [t for t in textes if t['role'] == 'jour']
    longueur = len(jours)
    par_id = {t['id']: t for t in textes}
    # Un texte inscrit en réserve qui devient texte du jour est une entrée (D-159 point 2) : il est jugé, pas « déplacé ».
    promus = {e['id'] for e in registre['textes'] if e['role'] == 'reserve' and e['id'] in par_id
              and par_id[e['id']]['role'] == 'jour'}
    inscrits = {e['id'] for e in registre['textes']} - promus
    # L'échange de deux textes du jour identiques sur tout ce que les outils comptent ne déplace aucun compte
    # (D-159 point 3) : il passe, et le registre suit.
    def compte(t):
        return (t['titre'].split()[0], t['vote']['objet'], porte_phrase(t), t['vote']['issue'],
                t['vote']['rejetDeProcedure'], t['tension'], t['sens'], t['commission'])
    pos = {e['id']: (e['role'], e['rang']) for e in registre['textes'] if e['id'] not in promus}
    echanges = {}
    for i, (r, k) in pos.items():
        t = par_id.get(i)
        if t is None or (t['role'], t['rang']) == (r, k) or r != 'jour' or t['role'] != 'jour':
            continue
        for j, (r2, k2) in pos.items():
            u = par_id.get(j)
            if j != i and u is not None and (u['role'], u['rang']) == (r, k) and (t['role'], t['rang']) == (r2, k2) \
                    and compte(t) == compte(u):
                echanges[i] = j
    # 1. Les textes déjà entrés ne sont jamais rejugés ; un retrait, une autre issue ou un déplacement est signalé.
    avant, apres, deplaces = {}, {}, []
    for e in registre['textes']:
        if e['id'] in promus:
            continue
        t = par_id.get(e['id'])
        if t is None or t['scrutin']['numero'] != e['scrutin'] or not porte_phrase(t) or t['vote']['issue'] != e['issue'] \
                or (e['role'] == 'jour' and t['role'] != 'jour'):
            pb.append(f"Phrase fixe (D-155) {e['id']} : retiré des textes du jour, sans la phrase ou d'une autre issue "
                      f"depuis son entrée ({e['role']} {e['rang']}) ; un retrait repasse par Game design, puis l'entrée "
                      f"sort du registre avec la référence de son avis")
            continue
        if e['role'] == 'jour':
            avant[e['rang']] = e['issue']
        if t['role'] == 'jour':
            apres[t['rang']] = t['vote']['issue']
        if (t['role'], t['rang']) != (e['role'], e['rang']) and e['id'] not in echanges:
            deplaces.append(e['id'])
            pb.append(f"Phrase fixe (D-155) {e['id']} : déplacé ({e['role']} {e['rang']} au registre, {t['role']} "
                      f"{t['rang']} au lot) ; un décalage d'un rang suit D-097 point 3 (le plus grand écart ne grandit "
                      f"pas : voir la ligne « déplacements » des contrôles à confirmer), tout autre déplacement repasse "
                      f"par Game design ; le registre est mis à jour après, avec la référence")
    for i in sorted(echanges):
        if i < echanges[i]:
            conf.append(f"Phrase fixe (D-159 point 3) : échange de {i} et {echanges[i]} (jours {par_id[i]['rang']} et "
                        f"{par_id[echanges[i]]['rang']}), identiques sur tout ce que les outils comptent : aucun compte ne "
                        f"bouge, dans aucune fenêtre ; passe sans Game design, à lui signaler en une ligne ; registre mis à jour")
    if deplaces:
        conf.append(f"Phrase fixe (D-155), déplacements ({', '.join(deplaces)}) : fenêtre la plus déséquilibrée, au "
                    f"registre {pire_fenetre(avant, longueur)}, au lot {pire_fenetre(apres, longueur)} (premier jour, "
                    f"dernier jour, adoptés, textes à phrase ; None : aucune fenêtre à trois textes à phrase)"
                    + (' ; comptes identiques dans toutes les fenêtres' if avant == apres else ''))
    # 2. Les textes à phrase qui entrent : jugés dans l'ordre des jours, chacun avec les inscrits et les entrants d'avant.
    entrants = sorted((t for t in jours if porte_phrase(t) and t['id'] not in inscrits), key=lambda t: t['rang'])
    phrases = dict(apres)
    a_inscrire = []
    for t in entrants:
        phrases[t['rang']] = t['vote']['issue']
        lignes, refus = juger_phrase(phrases, t['rang'], longueur)
        if refus:
            pb.append(f"Phrase fixe (D-155) {t['id']} (jour {t['rang']}, {t['vote']['issue']}) : n'entre pas ; " + ' ; '.join(refus))
        elif t['id'] in entrees:
            a_inscrire.append({'id': t['id'], 'scrutin': t['scrutin']['numero'], 'role': 'jour', 'rang': t['rang'],
                               'issue': t['vote']['issue'], 'entree': datetime.date.today().isoformat(),
                               'fenetres': lignes})
            conf.append(f"Phrase fixe (D-155) {t['id']} (jour {t['rang']}) : entre et s'inscrit au registre ; " + ' ; '.join(lignes))
        else:
            pb.append(f"Phrase fixe (D-155) {t['id']} (jour {t['rang']}) : passerait à son entrée ({' ; '.join(lignes)}), "
                      f"mais n'est pas au registre : relancer avec --entree {t['id']} au moment où il entre")
    for i in sorted(set(entrees) - {t['id'] for t in entrants}):
        conf.append(f'Phrase fixe (D-155) --entree {i} : sans objet (pas un texte du jour à phrase hors du registre)')
    conf.append(f"Phrase fixe (D-155) : {len(registre['textes'])} texte(s) au registre, jamais rejugés ; "
                f"{len(entrants)} entrant(s)")
    # 3. Le vieillissement (D-155 point 4) : les 27 fenêtres qui finissent après le dernier jour écrit, sans nouveau
    #    texte à phrase ; la plus faible part d'adoptés dès trois textes à phrase (le seuil de la règle), et les
    #    fenêtres à un texte du côté qui manque pour trois de l'autre, ou moins, avec au moins quatre textes à phrase.
    plus_faible, alertes = None, []
    for fin in range(longueur + 1, longueur + FENETRE):
        deb = fin - FENETRE + 1
        a, n = compter_phrase(phrases, deb, fin)
        if n == 0:
            continue
        if n >= 3 and (plus_faible is None or a * plus_faible[3] < plus_faible[2] * n):
            plus_faible = (deb, fin, a, n)
        if n >= 4 and 3 * min(a, n - a) <= max(a, n - a):
            alertes.append(f"{deb}-{fin} : {a} adopté{'s' if a > 1 else ''} sur {n}")
    if plus_faible:
        conf.append(f'Phrase fixe (D-155 point 4), vieillissement des fenêtres qui finissent aux jours {longueur + 1} à '
                    f'{longueur + FENETRE - 1}, sans nouveau texte à phrase : plus faible part d’adoptés, dès trois textes à phrase, {plus_faible[2]} '
                    f'sur {plus_faible[3]} (fenêtre {plus_faible[0]}-{plus_faible[1]}) ; à un pour trois ou moins, '
                    f'dès quatre textes (retour à Game design avant d’ajouter un texte) : ' + (', '.join(alertes) or 'aucune'))
    if not a_inscrire and not echanges:
        return None
    textes_reg = []
    for e in registre['textes']:
        if e['id'] in echanges:
            e = dict(e, rang=par_id[e['id']]['rang'], echange=f"{datetime.date.today().isoformat()}, avec "
                                                               f"{echanges[e['id']]} (D-159 point 3)")
        if e['id'] not in promus or e['id'] not in {x['id'] for x in a_inscrire}:
            textes_reg.append(e)
    registre = dict(registre, textes=textes_reg + a_inscrire)
    return registre


def controles_phrase_table(cases, pb, conf):
    """D-155 point 1 sur la table entière : chaque case prévue qui porte la phrase est jugée comme si elle entrait à
    son jour, les cases prévues étant écrites dans l'ordre des jours (les textes écrits sont jugés sur le lot écrit)."""
    jours = sorted([c for c in cases if c['role'] == 'jour'], key=lambda c: c['rang'])
    dernier_ecrit = max([c['rang'] for c in jours if c.get('ecrit')] or [0])
    ecrits = {c['rang']: c['issue'] for c in jours if c.get('ecrit') and FORME_PHRASE in c.get('formes', [])
              and not c.get('procedure')}
    jugees = 0
    for c in jours:
        if c.get('ecrit') or FORME_PHRASE not in c.get('formes', []) or c.get('procedure'):
            continue
        d = c['rang']
        phrases = dict(ecrits)
        phrases.update({x['rang']: x['issue'] for x in jours if not x.get('ecrit') and x['rang'] <= d
                        and FORME_PHRASE in x.get('formes', []) and not x.get('procedure')})
        _, refus = juger_phrase(phrases, d, max(d, dernier_ecrit), 'jours écrits et cases')
        jugees += 1
        if refus:
            pb.append(f"Phrase fixe (D-155, table entière) : la case prévue du jour {d} ({c['issue']}) n'entrerait pas ; "
                      + ' ; '.join(refus))
    conf.append(f'Phrase fixe (D-155, table entière) : {jugees} case(s) prévue(s) à phrase jugée(s) à leur entrée')


def main(chemin_source, chemin_table, sortie_lot, sortie_fiches, sortie_controles, premiers_jours=(), entrees=()):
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
                      'commission': t['commission'], 'formes': forme_de(t), 'ecrit': True} for t in textes]
    conf += controles_lot(cases_ecrites, pb, 'lot écrit')
    registre = controles_phrase(textes, os.path.join(os.path.dirname(os.path.abspath(chemin_source)), NOM_REGISTRE),
                                set(entrees), pb, conf)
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
    controles_phrase_table(cases_table, pb, conf)
    if registre is not None:
        with open(os.path.join(os.path.dirname(os.path.abspath(chemin_source)), NOM_REGISTRE), 'w', encoding='utf-8') as f:
            json.dump(registre, f, ensure_ascii=False, indent=1)
            f.write('\n')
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
    if len(reste) % 2 or any(r not in ('--premier-jour', '--entree') for r in reste[::2]):
        sys.exit('arguments en trop : seuls --premier-jour AAAA-MM-JJ et --entree Tnn (répétables) suivent les cinq chemins')
    premiers = [v for o, v in zip(reste[::2], reste[1::2]) if o == '--premier-jour']
    entrees = [v for o, v in zip(reste[::2], reste[1::2]) if o == '--entree']
    for p in premiers:
        datetime.date.fromisoformat(p)
    for e in entrees:
        if not re.fullmatch(r'T\d\d', e):
            sys.exit(f'--entree {e} : un identifiant de texte (Tnn) est attendu')
    main(*sys.argv[1:6], premiers_jours=premiers, entrees=entrees)
