"""Construit le lot au format de jeu/textes/FORMAT.md, les fiches lisibles, et passe les contrôles automatiques.

Usage : python3 -I construire.py <source.json> <table.json> <sortie lot.json> <sortie fiches.md> <sortie controles.md>
        [--premier-jour AAAA-MM-JJ ...] [--entree Tnn ...] [--entrees fichier] [--jour-de-jeu AAAA-MM-JJ
        [--jour-du-gel AAAA-MM-JJ]]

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

Les trois formes de C21 (premier mot du titre, objet du vote, phrase fixe ; D-162, précisée par D-164) : une forme ne
bloque jamais un texte qui ne la porte pas ; un texte qui porte une forme est jugé une fois, à son entrée. La mémoire
des entrées est le registre du serveur (`entrees.json`, à côté du lot, ou --entrees fichier), écrit par l'outil du
serveur et seulement lu ici, par outils/entrees.py, qui reprend le calcul du serveur (cas communs : cas_communs.py).
- Registre lisible : C21 du lot écrit est celle du serveur (entrees.c21), pour chaque premier jour P donné, le jour de
  jeu étant celui de l'horloge (ou --jour-de-jeu AAAA-MM-JJ), et le jour du gel des soirs vides (D-202) le jour de jeu
  une demi-heure plus tard (avec --jour-de-jeu, ce jour-là, ou --jour-du-gel : ce jour ou le lendemain) ; un texte
  déclaré sauté dont le jour n'est pas ouvert bloque, sauf s'il vient au plus deux jours de jeu après le jour du gel
  (alors ni jugé ni compté) ; un texte dont le jour est ouvert passe pour servi et
  n'est jamais jugé (D-164 point 2 : ces outils ne bloquent jamais un texte dont le jour est passé, ils le signalent) ;
  un texte entré (même rang, même clé de formes) n'est jamais rejugé ; un texte qui entre, ou qui a changé (rang,
  premier mot, objet, issue, phrase), est jugé pour chaque forme qu'il porte, dans l'ordre des rangs : pour chaque
  fenêtre de 28 jours complète qui contient son jour (D-170 point 2 : ses 28 rangs placés, du jour 1 au plus tard au
  dernier jour écrit ; pour des textes qui entrent ensemble, au plus tard au plus grand de deux rangs, le dernier des
  textes qui n'entrent pas, rangs déjà occupés compris, et le sien ; pour un texte qui entre à la fin du
  lot, la seule fenêtre qui finit à son rang), avec lui moins de trois textes à la forme, rien n'est exigé ; avec lui au moins
  un tiers d'adoptés et un tiers de rejetés, la fenêtre passe ; sinon elle ne passe que si la part du côté qui manque est
  plus haute avec lui que sans lui (en entiers). Un texte rejugé est signalé en une ligne (D-164 point 2) ; une ligne
  sans texte du jour bloque : un retrait se déclare à l'outil du serveur (--retraits) et revient à Game design (D-164
  point 3) ; un décalage d'un rang ou un échange où rien ne bouge se déclare aussi (--deplacements), sinon il est rejugé.
- Pas de registre (avant le socle, tiré une fois à la fusion de la version du serveur) : comme le serveur, le premier
  mot et l'objet sont jugés sur toute fenêtre du lot écrit ; la phrase est jugée à son entrée avec le registre de
  Contenu `phrase-fixe.json`, à côté de la source (D-155 point 1) : un inscrit n'est jamais rejugé ; un texte à phrase
  qui n'y est pas est jugé, et `--entree Tnn` l'inscrit s'il passe ; un inscrit retiré, privé de la phrase, d'une autre
  issue ou déplacé bloque. Un registre illisible bloque, et la même règle s'applique.
Sur la table entière, chaque case prévue qui porte une forme est jugée comme si elle entrait à son jour, les cases
prévues étant écrites dans l'ordre des jours, avec la règle de D-162 et les fenêtres de D-170 (les cases prévues entrent
après la version du serveur, D-162 point 2) : seule la fenêtre complète qui finit à son jour. Une case prévue ne porte
que les formes que la table connaît : son objet, et « Supprimer » avec la phrase pour une suppression. Le vieillissement
(D-164 point 5, fenêtres de D-170 point 3) est mesuré pour les trois formes : l'écart des fenêtres complètes et de celles
qui finissent dans les 7 jours après le dernier jour écrit, sans texte nouveau ; dès deux textes, retour à Game design.
D-171 point 3 (outils/tirage.py) : un texte écrit qui prend la place d'une case de la table d'une autre issue est
signalé (le remplaçant garde l'issue de la case quand un texte de cette issue tient toutes les règles, après la priorité
des tensions ; sinon, la version de la table passe la mesure avant sa mise en ligne) ; avec --en-ligne R (le dernier jour
en ligne), le côté est mesuré sur le lot écrit (fenêtres de D-170 point 3, tous les soirs, sauf un jour sauté) ; dès
un écart de deux dans une fenêtre qui compte un soir pas encore en ligne, retour à Game design. Un nouvel ordre de la
table passe la vérification de D-171 au tirage (planifier.py), pas ici.
"""
import calendar
import datetime
import hashlib
import json
import os
import re
import sys
import importlib.util
import unicodedata
from collections import Counter

ICI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('entrees', os.path.join(ICI, 'entrees.py'))
E = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(E)
_spec_t = importlib.util.spec_from_file_location('tirage', os.path.join(ICI, 'tirage.py'))
T = importlib.util.module_from_spec(_spec_t)
_spec_t.loader.exec_module(T)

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


def controles_lot(cases, pb, quoi, c21_fenetres=True):
    """cases : liste ordonnée de dictionnaires (role, rang, tension, sens, issue, commission, forme, groupes).
    c21_fenetres : C21 sur toute fenêtre (le serveur sans registre) ; sinon C21 est jugée à l'entrée, ailleurs."""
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
    # C21, comme le serveur sans registre des entrées (controles-textes.ts) : premier mot du titre, objet du vote
    # (« objet:… » : arbitrage de l'équipe, D-073 point 9, 20 décembre 2026) ; fenêtres glissantes de 28 textes du jour,
    # le lot entier s'il est plus court ; les rejets de procédure n'entrent dans aucun compte. La phrase fixe n'est pas
    # jugée ici, mais à son entrée (D-155 point 1 : controles_phrase). Avec le registre, et sur la table entière, les
    # trois formes sont jugées à l'entrée (D-162 : controles_entrees et controles_formes_table).
    for k, f in (enumerate(fenetres(jours, 28)) if c21_fenetres else ()):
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


def fenetres_du_jour(d, longueur):
    """Les fenêtres de 28 jours complètes (premier jour, dernier jour) qui contiennent le jour d : du jour 1 ou après,
    jusqu'au jour `longueur` au plus (D-155 point 1, précisé par D-170 point 2)."""
    return [(k, k + FENETRE - 1) for k in range(max(1, d - FENETRE + 1), min(d, longueur - FENETRE + 1) + 1)]


def compter_phrase(phrases, deb, fin, sauf=None):
    """phrases : {rang: issue} des textes du jour à phrase. Rend (adoptés, textes) entre deb et fin, sans le rang `sauf`."""
    a = n = 0
    for r, issue in phrases.items():
        if deb <= r <= fin and r != sauf:
            n += 1
            a += issue == 'adopte'
    return a, n


def juger_phrase(phrases, d, longueur, jours_de='jours écrits'):
    """D-155 point 1 : le texte à phrase du jour d (dans `phrases`) entre ; `longueur` est le dernier jour d'une fenêtre
    complète (le dernier jour écrit, ou, pour des textes qui entrent ensemble, le jour avant le suivant d'entre eux).
    Chaque fenêtre complète qui contient d est jugée (D-170 point 2).
    Rend (une ligne par fenêtre jugée, les lignes des fenêtres qui ne passent pas)."""
    lignes, refus = [], []
    for deb, fin in fenetres_du_jour(d, longueur):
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
    for k, t in enumerate(entrants):
        phrases[t['rang']] = t['vote']['issue']
        # D-170 point 2 : une fenêtre complète ne contient aucun texte qui entre avec lui à un rang plus grand.
        limite = entrants[k + 1]['rang'] - 1 if k + 1 < len(entrants) else longueur
        lignes, refus = juger_phrase(phrases, t['rang'], limite)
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


EXPLICATIONS_C21 = {
    'forme qui annonce le vote': " : le texte n'entre pas (fenêtre numérotée par son premier jour) ; retour à Game design",
    'entrée rejugée': ' : texte inscrit qui a changé (rang, premier mot, objet, issue ou phrase), rejugé comme une entrée ; '
                      "s'il passe, à signaler en une ligne (D-164 point 2)",
    'entrée sans texte': " : ligne du registre sans texte du jour ; un retrait se déclare à l'outil du serveur (--retraits) "
                         'et revient à Game design (D-164 point 3)',
    'jour ouvert sans ligne': ' : jour passé, sans ligne à ce rang au registre ; servi ou sauté, le serveur tranche '
                              "(D-164 point 2 : ces outils ne bloquent jamais un texte dont le jour est passé) ; un texte "
                              "sauté se déclare à l'outil du serveur (--sautes)",
    'sauté avant son jour': " : déclaré sauté, alors que son jour n'est pas ouvert et vient plus de deux jours de jeu "
                            'après le jour du gel (D-202 point 2)',
    'forme vieillie': ' : fenêtre du lot écrit hors bornes, où aucun texte n’entre avec cette forme (vieillissement)',
}


def controles_entrees(lot, registre, chemin, premiers_jours, jour_de_jeu, pb, conf, jour_du_gel=None):
    """C21 du lot écrit avec le registre des entrées (D-162 ; D-164), comme le serveur (entrees.c21), pour chaque premier
    jour donné ; sans premier jour, aucun jour n'est tenu pour ouvert. `jour_du_gel` (D-202) : un texte déclaré sauté
    dont le jour n'est pas ouvert passe s'il vient au plus deux jours de jeu après ce jour-là."""
    jour = sorted((t for t in lot['textes'] if t['role'] == 'jour'), key=lambda t: t['rang'])
    if registre['phraseFixe'] != PHRASE_SUPPRESSION:
        pb.append('C21 (entrées) : la phrase fixe du registre n’est pas celle de Contenu ('
                  + ('le registre ne la compte pas' if registre['phraseFixe'] is None else 'autre chaîne') + ')')
    for t in jour:
        if not E.premier_mot_sur(t['titre']):
            pb.append(f"C21 (entrées) {t['id']} : premier mot du titre hors des lettres latines ; ses minuscules, donc sa "
                      f'clé de formes, peuvent différer de celles du serveur (outils/entrees.py)')
    place = E.FENETRE - len(jour) if lot['lot'].get('lancement') and len(jour) < E.FENETRE else None
    for p in (premiers_jours or [None]):
        quand = (f'premier jour {p}, jour de jeu {jour_de_jeu}, jour du gel {jour_du_gel}' if p
                 else 'sans premier jour, aucun jour ouvert')
        for sorte, texte, ou, motif in E.c21(jour, registre, p, jour_de_jeu if p else None, None, place,
                                             jour_du_gel if p else None):
            (pb if sorte == 'bloquant' else conf).append(f"C21 (entrées, {quand}) {texte or 'lot'} {ou} : {motif}"
                                                         + EXPLICATIONS_C21.get(motif, ''))
    phrase = registre['phraseFixe']
    entres = [t['id'] for t in jour if (e := registre['entrees'].get(t['id'])) is not None and e['rang'] == t['rang']
              and e['cle'] == E.cle_de_formes(t, phrase)]
    conf.append(f"C21 (entrées) : registre lu ({os.path.basename(chemin)}), {len(registre['entrees'])} lignes, dont "
                f"{sum(e['saute'] for e in registre['entrees'].values())} sautée(s) ; {len(entres)} texte(s) du jour "
                f"entré(s) tels quels, {len(jour) - len(entres)} jugé(s) ou servi(s) (le détail ci-dessus)")


def controles_vieillissement(textes, phrase, sautes, conf):
    """D-164 point 5, fenêtres de D-170 point 3 : l'écart des fenêtres complètes et de celles qui finissent dans les 7
    jours après le dernier jour écrit, sans texte nouveau, pour les trois formes ; un écart de deux textes ou plus
    renvoie vers Game design. Rend ces alertes."""
    jour = [t for t in textes if t['role'] == 'jour']
    dernier, pire, alertes = E.mesure_du_vieillissement(
        jour, lambda t: [] if t['id'] in sautes else E.formes_du_texte(t, phrase))
    conf.append(f'Vieillissement (D-164 point 5 ; D-170 point 3), fenêtres complètes et fenêtres qui finissent aux jours '
                f'{dernier + 1} à {dernier + E.JOURS_APRES}, comptées sur les seuls jours écrits, sans texte nouveau : écart maximal '
                + (', '.join(f'{s} {e} (fenêtre {d}-{f})' for s, (e, (d, f)) in sorted(pire.items())) or 'aucune forme')
                + ' ; écart de deux textes ou plus (retour à Game design avant toute mise en ligne) : '
                + (', '.join(f"{E.sorte_de_forme(fo)} « {fo.split(':', 1)[-1]} » fenêtre {d}-{f} : écart {e}"
                             for fo, d, f, e in alertes) or 'aucun'))
    return alertes


def controles_formes_table(cases, sautes, pb, conf):
    """D-162 sur la table entière : chaque case prévue qui porte une forme est jugée comme si elle entrait à son jour,
    les cases prévues étant écrites dans l'ordre des jours ; elle compte les textes écrits (sauf les sautés) et les
    cases prévues des jours d'avant, jamais celles d'après (D-164 point 1) ; seule la fenêtre complète qui finit à son
    jour est jugée (D-170 point 2)."""
    jours = sorted([c for c in cases if c['role'] == 'jour'], key=lambda c: c['rang'])
    suite = [{'formes': c['formes_serveur'] if 'formes_serveur' in c else
              ([] if c.get('procedure') else [E.forme_de_case(f, FORME_PHRASE) for f in c.get('formes', [])]),
              'adopte': c['issue'] == 'adopte'} for c in jours]
    jugees = 0
    for p, c in enumerate(jours):
        if c.get('ecrit') or not suite[p]['formes']:
            continue
        jugees += 1
        compte = (lambda q, p=p: (jours[q].get('ecrit') and jours[q].get('id') not in sautes)
                  or (not jours[q].get('ecrit') and q < p))
        for forme, debut in E.fenetres_refusees(suite, p, suite[p]['formes'], compte, c['issue'] == 'adopte', limite=p):
            pb.append(f"C21 (table entière, à l'entrée) : la case prévue du jour {c['rang']} ({c['issue']}) n'entrerait "
                      f"pas : {E.sorte_de_forme(forme)} « {forme.split(':', 1)[-1]} », fenêtre "
                      f"{jours[debut]['rang']}-{jours[debut]['rang'] + E.FENETRE - 1}")
    conf.append(f'C21 (table entière, D-162) : {jugees} case(s) prévue(s) à forme jugée(s) à leur entrée')


def issues_changees(table_cases, ecrits):
    """D-171 point 3 : les cases du jour de la table dont le texte écrit au même rang n'a pas l'issue de la case.
    `ecrits` : {(rôle, rang): case écrite}. Rend [(rang, issue de la case, issue du texte)]."""
    sortie = []
    for c in table_cases:
        e = ecrits.get((c['role'], c['rang']))
        if c['role'] == 'jour' and e is not None and c.get('issue') is not None and e['issue'] != c['issue']:
            sortie.append((c['rang'], c['issue'], e['issue']))
    return sorted(sortie)


def jours_du_cote(cases, sautes):
    """La suite que lit tirage.py : les cases du jour, par rang, avec leur côté (un jour sauté n'est pas un soir)."""
    return [{'rang': c['rang'], 'adopte': c['issue'] == 'adopte', 'saute': c.get('id') in sautes, 'formes': []}
            for c in sorted((c for c in cases if c['role'] == 'jour'), key=lambda c: c['rang'])]


def controles_cote(cases_table, dernier_ecrit, sautes, en_ligne, conf):
    """D-171 point 3 : la mesure du côté, sur le lot écrit (les jours jusqu'au dernier jour écrit). Rend les alertes."""
    if en_ligne is None:
        conf.append('Côté (D-171 point 3) : non mesuré (--en-ligne absent)')
        return []
    jours = jours_du_cote(cases_table, sautes)
    alertes = []
    for quoi, dernier in (('lot écrit', dernier_ecrit),):
        pire, al, notes = T.mesurer_le_cote(jours, en_ligne, dernier)
        alertes += [(quoi,) + a for a in al]
        conf.append(f'Côté (D-171 point 3), {quoi}, jours 1 à {dernier}, en ligne jusqu\'au jour {en_ligne} : écart maximal '
                    + ', '.join(f'indice {i} {e} (fenêtre {d}-{d + E.FENETRE - 1})' for i, (e, d) in sorted(pire.items()))
                    + ' ; écart de deux ou plus avec un soir pas encore en ligne (retour à Game design) : '
                    + (', '.join(f'indice {i} fenêtre {d}-{d + E.FENETRE - 1} écart {e}' for i, d, n, j, e in al) or 'aucun')
                    + (' ; dans une fenêtre toute en ligne (noté) : '
                       + ', '.join(f'indice {i} fenêtre {d}-{d + E.FENETRE - 1} écart {e}' for i, d, n, j, e in notes)
                       if notes else ''))
    return alertes


def main(chemin_source, chemin_table, sortie_lot, sortie_fiches, sortie_controles, premiers_jours=(), entrees=(),
         chemin_entrees=None, jour_de_jeu=None, en_ligne=None, jour_du_gel=None):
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
                      'commission': t['commission'], 'formes': forme_de(t), 'ecrit': True,
                      'formes_serveur': E.formes_du_texte(t, PHRASE_SUPPRESSION)} for t in textes]
    # C21 (D-162) : le registre des entrées du serveur, lu à un seul endroit (outils/entrees.py).
    chemin_reg = E.chemin_du_registre(sortie_lot, chemin_entrees)
    registre_entrees = E.lire_registre(chemin_reg)
    avec_registre = isinstance(registre_entrees, dict)
    conf += controles_lot(cases_ecrites, pb, 'lot écrit', c21_fenetres=not avec_registre)
    registre = None
    if avec_registre:
        # Le jour de jeu et le jour du gel (D-202) se lisent à la même heure, celle du contrôle. Avec --jour-de-jeu seul,
        # l'heure n'est pas connue : le jour du gel est ce jour-là, la lecture la plus stricte.
        maintenant = datetime.datetime.now(datetime.timezone.utc)
        jj = jour_de_jeu or E.jour_de_jeu(maintenant)
        gel = jour_du_gel or (jj if jour_de_jeu else E.jour_du_gel(maintenant))
        controles_entrees(lot, registre_entrees, chemin_reg, premiers_jours, jj, pb, conf, gel)
        for i in sorted(set(entrees)):
            conf.append(f'--entree {i} : sans objet ; le registre des entrées est tenu par le serveur (D-162), '
                        f'{NOM_REGISTRE} ne l’est plus')
    else:
        if registre_entrees is None:
            pb.append(f'C21 : registre des entrées illisible ({os.path.basename(chemin_reg)}) ; C21 juge le lot entier, '
                      f'comme le serveur, et l’outil du serveur échoue')
        else:
            conf.append(f'C21 : aucun registre des entrées ({os.path.basename(chemin_reg)}, à côté du lot) ; comme le '
                        f'serveur, le premier mot et l’objet sont jugés sur toute fenêtre du lot écrit, la phrase à son '
                        f'entrée par {NOM_REGISTRE}')
        registre = controles_phrase(textes, os.path.join(os.path.dirname(os.path.abspath(chemin_source)), NOM_REGISTRE),
                                    set(entrees), pb, conf)
    sautes = {i for i, e in registre_entrees['entrees'].items() if e['saute']} if avec_registre else set()
    for fo, d, f, e in controles_vieillissement(textes, registre_entrees['phraseFixe'] if avec_registre
                                                 else PHRASE_SUPPRESSION, sautes, conf):
        print(f'  RETOUR À GAME DESIGN (D-164 point 5) : {E.sorte_de_forme(fo)}, fenêtre {d}-{f}, écart {e}')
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
    conf += controles_lot(cases_table, pb, 'table entière', c21_fenetres=False)
    controles_formes_table(cases_table, sautes, pb, conf)
    changees = issues_changees(table['cases'], ecrits)
    for r, avant, apres in changees:
        print(f'  D-171 point 3 : le texte écrit au jour {r} n\'a pas l\'issue de sa case dans la table')
    conf.append('D-171 point 3, issue des cases : ' + (
        '; '.join(f'le texte écrit au jour {r} n\'a pas l\'issue de sa case dans la table ({avant} → {apres}) : garder '
                  'l\'issue de la case si un texte de cette issue tient toutes les règles, après la priorité des tensions '
                  '(D-097 point 1) ; sinon, la version de la table passe la mesure du côté avant sa mise en ligne'
                  for r, avant, apres in changees) or 'chaque texte écrit a l\'issue de sa case'))
    dernier_ecrit = max(t['rang'] for t in textes if t['role'] == 'jour')
    for quoi, i, d, n, j, e in controles_cote(cases_table, dernier_ecrit, sautes, en_ligne, conf):
        print(f'  RETOUR À GAME DESIGN (D-171 point 3) : côté, {quoi}, indice {i}, fenêtre {d}-{d + E.FENETRE - 1}, écart {e}')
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
    if len(reste) % 2 or any(r not in ('--premier-jour', '--entree', '--entrees', '--jour-de-jeu', '--jour-du-gel',
                                       '--en-ligne') for r in reste[::2]):
        sys.exit('arguments en trop : seuls --premier-jour AAAA-MM-JJ et --entree Tnn (répétables), --entrees fichier, '
                 '--jour-de-jeu AAAA-MM-JJ, --jour-du-gel AAAA-MM-JJ et --en-ligne R (le dernier jour en ligne) suivent '
                 'les cinq chemins')
    premiers = [v for o, v in zip(reste[::2], reste[1::2]) if o == '--premier-jour']
    entrees = [v for o, v in zip(reste[::2], reste[1::2]) if o == '--entree']
    uniques = {o: [v for o2, v in zip(reste[::2], reste[1::2]) if o2 == o]
               for o in ('--entrees', '--jour-de-jeu', '--jour-du-gel', '--en-ligne')}
    if any(len(v) > 1 for v in uniques.values()):
        sys.exit('--entrees, --jour-de-jeu, --jour-du-gel et --en-ligne se donnent une fois au plus')
    if uniques['--en-ligne'] and not re.fullmatch(r'[0-9]+', uniques['--en-ligne'][0]):
        sys.exit('--en-ligne : un rang (un entier) est attendu')
    for p in premiers + uniques['--jour-de-jeu'] + uniques['--jour-du-gel']:
        if not E.date_valide(p):
            sys.exit(f'{p} : une date AAAA-MM-JJ est attendue')
    if uniques['--jour-du-gel'] and not uniques['--jour-de-jeu']:
        sys.exit('--jour-du-gel se donne avec --jour-de-jeu (sans eux, les deux se lisent à l’horloge)')
    if uniques['--jour-du-gel']:
        jj_, gel_ = (datetime.date.fromisoformat(uniques[o][0]) for o in ('--jour-de-jeu', '--jour-du-gel'))
        if not jj_ <= gel_ <= jj_ + datetime.timedelta(days=1):
            sys.exit('--jour-du-gel : le jour de jeu ou le lendemain est attendu (une demi-heure après le contrôle)')
    for e in entrees:
        if not re.fullmatch(r'T\d\d', e):
            sys.exit(f'--entree {e} : un identifiant de texte (Tnn) est attendu')
    main(*sys.argv[1:6], premiers_jours=premiers, entrees=entrees, chemin_entrees=(uniques['--entrees'] or [None])[0],
         jour_de_jeu=(uniques['--jour-de-jeu'] or [None])[0], jour_du_gel=(uniques['--jour-du-gel'] or [None])[0],
         en_ligne=int(uniques['--en-ligne'][0]) if uniques['--en-ligne'] else None)
