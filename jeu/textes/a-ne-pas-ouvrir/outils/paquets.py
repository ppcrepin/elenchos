"""Paquets pour les vérifications indépendantes, tirés du lot (rien n'est recopié à la main).

Usage : python3 -I paquets.py <lot.json> <table.json> <dossier de sortie>

Écrit :
- annotation/paquet-textes.md : titre et trois lignes de chaque texte, dans un ordre tiré ; l'annotateur dit la tension
  (parmi les huit) et la valeur que sert « être favorable » ;
- annotation/paquet-raisons.md : chaque raison seule, avec le titre et les lignes de son texte, dans un ordre tiré,
  sous un code neutre ; l'annotateur dit le côté (pour ou contre), puis la valeur servie, ou « aucune des deux » ;
- annotation/cle.json : la clé (code -> texte, raison, côté, pôle, tension, sens), à ne jamais donner à l'annotateur ;
- releve/feuille-votes.md : pour chaque scrutin, les cases à remplir par un relevé indépendant (sans nos réponses) ;
- releve/cle-votes.json : nos réponses, pour la comparaison ;
- recoupement/liste.md : scrutins, dossiers et mesures du lot et de la table, pour le recoupement avec les essais.
Graine fixe : le même lot donne les mêmes paquets.
Depuis le 21 décembre 2026 (vague 6), les deux paquets disent ce que veut dire « favorable » pour un titre en
« Supprimer … » : à la vague 5, trois raisons d'amendements de suppression ont été lues du côté de l'article.
Depuis le 22 décembre 2026 (vague 11), la feuille du relevé dit l'« étape » au sens du jeu (C9 : un amendement ou un
article rejeté est toujours « aucune », même si le texte continue) et l'auteur de ce qui est voté (pour un amendement,
son premier signataire), et demande les mots du format seuls : aux vagues 6, 9 et 10, cinq relevés ont donné l'étape
du texte (« navette ») pour un amendement rejeté, et la vague 10 a donné des mots libres (accents, sigles, détails).
Depuis le 22 décembre 2026 (douzième agent Contenu, après la vague 11), la feuille demande pour « suite » la valeur
JSON null, sans guillemets (la vague 11 a écrit la chaîne « null », deux écarts de forme), et pour la commission son
libellé court, celui du lot : le libellé d'édition de l'organe sans « de la » (la vague 11 a donné le libellé entier,
un écart de forme, même organe).
"""
import hashlib
import json
import os
import random
import sys

TENSIONS = {
    'S': ('la sécurité', 'la liberté'), 'EM': ("l'égalité", 'le mérite'),
    'SR': ('la solidarité collective', 'la responsabilité individuelle'), 'P': ('la précaution', "l'innovation"),
    'T': ('la tradition', 'le changement'), 'SO': ("l'indépendance", "l'ouverture"), 'EP': ("l'État", 'le privé'),
    'L': ('la décision locale', 'la décision nationale'),
}


def code(*parts):
    return hashlib.sha256('|'.join(parts).encode()).hexdigest()[:6].upper()


def main(chemin_lot, chemin_table, sortie):
    with open(chemin_lot, encoding='utf-8') as f:
        lot = json.load(f)
    with open(chemin_table, encoding='utf-8') as f:
        table = json.load(f)
    for d in ('annotation', 'releve', 'recoupement'):
        os.makedirs(os.path.join(sortie, d), exist_ok=True)
    rng = random.Random(4417)
    textes = lot['textes'][:]
    rng.shuffle(textes)
    liste_t = '\n'.join(f'- {k} : {a} ou {b}' for k, (a, b) in TENSIONS.items())
    A = ['# Paquet A · les textes', '',
         'Pour chaque texte : (1) la tension principale, parmi les huit ci-dessous ; (2) la valeur que sert le fait d\'être *favorable* au texte ; (3) une ligne de doute si besoin. Ne cherchez aucune information extérieure.', '',
         '« Favorable » veut dire favorable à ce que propose le titre : pour un titre en « Supprimer … », favorable à la suppression.', '',
         liste_t, '']
    cle = {'textes': {}, 'raisons': {}}
    for t in textes:
        c = code('texte', t['id'])
        cle['textes'][c] = {'id': t['id'], 'tension': t['tension'], 'sens': t['sens']}
        A += [f'## Texte {c}', '', f"**{t['titre']}**", ''] + [f'> {l}' for l in t['lignes']] + ['', 'Tension : … · Être favorable sert : … · Doute : …', '']
    raisons = [(t, r) for t in lot['textes'] for r in t['raisons']]
    rng.shuffle(raisons)
    B = ['# Paquet B · les raisons, une par une', '',
         'Chaque fiche montre un texte et UNE raison. Dites : (1) si la raison défend une position favorable ou défavorable au texte ; (2) la valeur qu\'elle sert, parmi les deux valeurs de la tension indiquée, ou « aucune des deux » (raison pratique : coût, faisabilité, droit…). Ne regardez pas les autres fiches du même texte avant d\'avoir répondu.', '',
         '« Favorable » veut dire favorable à ce que propose le titre : pour un titre en « Supprimer … », une raison favorable défend la suppression, une raison défavorable défend ce que l\'article prévoit. Répondez au paquet A avant d\'ouvrir ce paquet.', '']
    for t, r in raisons:
        c = code('raison', t['id'], r['id'])
        a, b = TENSIONS[t['tension']]
        cle['raisons'][c] = {'id': t['id'], 'raison': r['id'], 'cote': r['cote'], 'pole': r['pole'], 'tension': t['tension'], 'sens': t['sens']}
        B += [f'## Fiche {c}', '', f"**{t['titre']}**", ''] + [f'> {l}' for l in t['lignes']] + ['',
              f"Raison : « {r['texte']} »", '', f'Tension : {a} ou {b}.', '',
              'Côté : favorable / défavorable · Valeur servie : … / … / aucune des deux · Doute : …', '']
    with open(os.path.join(sortie, 'annotation', 'paquet-textes.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(A))
    with open(os.path.join(sortie, 'annotation', 'paquet-raisons.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(B))
    with open(os.path.join(sortie, 'annotation', 'cle.json'), 'w', encoding='utf-8') as f:
        json.dump(cle, f, ensure_ascii=False, indent=1)
    # relevé indépendant des votes
    V = ['# Relevé indépendant des votes', '',
         'Pour chaque scrutin, relevez dans l\'open data de l\'Assemblée (fichier du scrutin, dossier législatif, acteurs et organes) et sur la page du scrutin, sans autre aide :',
         'Dans chaque case, écrivez le mot demandé seul (les mots entre guillemets ci-dessous, sans accent) ; le détail et les preuves vont dans vos sources.',
         '- objet du vote : « texte » (le texte entier), « article », « amendement », « motion » ou « resolution » ;',
         '- issue : « adopte » ou « rejete » ; date du vote (AAAA-MM-JJ) ;',
         '- étape, au sens du jeu : elle ne dit pas où en est le texte, mais si ce que le vote a décidé part au Sénat. « aucune » pour un amendement ou un article rejeté, même si le texte continue sa navette ; « aucune » aussi pour une résolution, et pour un amendement ou un article adopté dans un texte qui n\'a jamais été transmis au Sénat. « navette » si le Sénat devait encore voter le texte qui porte la mesure adoptée (ou le texte rejeté qui lui est quand même transmis) ; « definitif » si c\'était le vote définitif du Parlement sur le texte. Notez à part, dans vos sources, où en était le texte lui-même ;',
         '- suite : « texte_tombe » si le texte entier est tombé le jour même, « texte_retire » s\'il a été retiré le jour même ; sinon null, sans guillemets : dans vos réponses JSON, la valeur null (« "suite": null »), pas la chaîne « "null" » ;',
         '- auteur, de ce qui est voté : pour un amendement, son premier signataire (pas l\'auteur du texte) ; pour un texte entier, un article ou une résolution, l\'auteur du texte. Type (« depute », « senateur », « gouvernement » ou « commission »), nom, groupe le jour du dépôt (libellé entier de l\'organe, sans sigle), date du dépôt ;',
         '- commission saisie au fond à l\'Assemblée, sous son libellé court : le libellé d\'édition de l\'organe dans l\'open data (champ « libelleEdition »), sans « de la » au début, par exemple « commission des finances » et non « Commission des finances, de l\'économie générale et du contrôle budgétaire » ; une commission spéciale garde son libellé d\'édition entier, même long ;',
         '- pour chaque orateur nommé : son vote personnel à ce scrutin (« pour » ou « contre ») et son groupe le jour de la séance (libellé entier de l\'organe, sans sigle).', '']
    cv = {}
    for t in lot['textes']:
        sc = t['scrutin']
        noms = ', '.join(sorted({r['depute']['nom'] for r in t['raisons']}))
        V += [f"## Scrutin {sc['numero']} ({sc['legislature']}e législature)", '', f'Orateurs : {noms}.', '',
              'Objet : … · Issue : … · Date : … · Étape : … · Suite : … · Auteur : … · Commission : … · Votes et groupes des orateurs : …', '']
        cv[str(sc['numero'])] = {'id': t['id'], 'vote': t['vote'], 'auteur': t['auteur'], 'commission': t['commission'],
                                 'orateurs': {r['depute']['nom']: {'groupe': r['depute']['groupe'], 'cote': r['cote'], 'date': r['source']['date']} for r in t['raisons']}}
    with open(os.path.join(sortie, 'releve', 'feuille-votes.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(V))
    with open(os.path.join(sortie, 'releve', 'cle-votes.json'), 'w', encoding='utf-8') as f:
        json.dump(cv, f, ensure_ascii=False, indent=1)
    # recoupement avec les essais
    R = ['# Liste pour le recoupement avec les essais', '',
         'Pour chaque ligne : le scrutin, le dossier ou le texte, la mesure. À comparer aux lots des deux essais (textes joués, réserves, fiches écartées, fiche légère), par numéro de scrutin, par dossier et par mesure (A.5 : aucune mesure déjà jouée, même votée dans un autre dossier). Répondre, ligne par ligne : libre, ou en conflit (avec la raison).', '',
         '| Case | Scrutin | Sujet (mesure) | État |', '|---|---|---|---|']
    titres = {(t['role'], t['rang']): t['titre'] for t in lot['textes']}
    for c in table['cases']:
        sujet = titres.get((c['role'], c['rang'])) or c.get('sujet') or ''
        R.append(f"| {c['role']} {c['rang']} | {c.get('scrutin') or 'à pourvoir'} | {sujet} | {c.get('etat', '')} |")
    with open(os.path.join(sortie, 'recoupement', 'liste.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(R) + '\n')
    print(len(textes), 'textes ;', len(raisons), 'raisons ;', len(table['cases']), 'cases')


if __name__ == '__main__':
    main(*sys.argv[1:4])
