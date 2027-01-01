"""Écrit une fiche de la législature précédente (16e) dans un fichier à part, avec des extraits recopiés par le programme.
Copie de outils/ajouter.py (même vérification : orateur, vote, groupe du jour du scrutin), qui ne touche jamais le lot
(legislature-precedente/, 1er janvier 2027) : la fiche va dans <sortie.json>, législature 16, adresses en /dyn/16/.
Le groupe vérifié est celui de l organe de la 16e le jour du scrutin : son nom à la date du vote (D-197 point 2,
condition 2 de Juridique, partie 2).

Usage : python3 -I ajouter_lp.py <fiche.json> <sortie.json> <index.json> <debats.json> <dossier des comptes rendus XML>

La fiche est un texte au format de FORMAT.md (avec « _notes »), sauf la source de chaque raison, donnée ainsi :
  "source": { "para": "<id_syceron du paragraphe>", "debut": "<premiers mots>", "fin": "<derniers mots>", "cr": "<fichier>" }
« cr » est facultatif (par défaut, le compte rendu relié au scrutin). Le programme :
- recopie l'extrait tel quel, du premier mot de « debut » au dernier de « fin », dans le paragraphe nommé
  (un saut de ligne du compte rendu y devient une espace : fonction plat) ;
- met l'adresse du compte rendu et la date de la séance ;
- vérifie que l'orateur du paragraphe est le député nommé, qu'il a voté dans le sens de sa raison à ce scrutin,
  et que son groupe (celui du scrutin) est celui de la fiche ; tout écart est affiché, et la fiche n'est pas écrite.
Ajoute aussi scrutin, lienScrutin, erratum (null) et une empreinte vide (construire.py la calcule).
"""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

NS = '{http://schemas.assemblee-nationale.fr/referentiel}'
ORDRE = {'entree': 0, 'jour': 1, 'reserve': 2}


def norme(s):
    return re.sub(r'\s+', ' ', s.replace('\u2019', "'").replace('\u00a0', ' ').replace('\u202f', ' ')).strip()


def plat(e):
    """Texte d'un élément du compte rendu ; un saut de ligne (<br/>) compte pour une espace, comme le veut la
    convention des extraits (sans lui, « achetés.<br/>Un jour » devenait « achetés.Un jour »)."""
    morceaux = []

    def suivre(x):
        if x.tag.split('}')[-1] == 'br':
            morceaux.append(' ')
        if x.text:
            morceaux.append(x.text)
        for enfant in x:
            suivre(enfant)
            if enfant.tail:
                morceaux.append(enfant.tail)

    suivre(e)
    return ''.join(morceaux)


def resoudre(raisons, numero, chemin_index, chemin_debats, dossier_cr):
    """Remplace chaque source {para, debut, fin[, cr]} par {adresse, date, extrait} ; rend la liste des écarts."""
    with open(chemin_index, encoding='utf-8') as f:
        s = next(x for x in json.load(f) if x['numero'] == numero)
    with open(chemin_debats, encoding='utf-8') as f:
        d = json.load(f)['debats'].get(str(numero), {})
    votes = {}
    for g in s['groupes']:
        for pos, cle in (('pour', 'votantsPour'), ('contre', 'votantsContre'), ('abst', 'votantsAbstention')):
            for a in g[cle]:
                votes[a] = (pos, g['libelle'])
    erreurs = []
    caches = {}
    for r in raisons:
        src = r['source']
        if 'para' not in src:
            continue
        cr = src.get('cr') or d.get('cr')
        if cr not in caches:
            caches[cr] = ET.parse(os.path.join(dossier_cr, cr)).getroot()
        racine = caches[cr]
        p = next((p for p in racine.iter(NS + 'paragraphe') if p.get('id_syceron') == src['para']), None)
        if p is None:
            erreurs.append(f"{r['id']} : paragraphe {src['para']} absent de {cr}")
            continue
        n = norme(plat(p.find(NS + 'texte')))
        i = n.find(norme(src['debut']))
        j = n.find(norme(src['fin']), i if i >= 0 else 0)
        if i < 0 or j < 0:
            erreurs.append(f"{r['id']} : début ou fin introuvable dans {src['para']}")
            continue
        extrait = n[i:j + len(norme(src['fin']))]
        noms = [x.text for x in p.iter(NS + 'nom')]
        nom = noms[0] if noms else ''
        if norme(r['depute']['nom']).split()[-1].lower() not in nom.lower():
            erreurs.append(f"{r['id']} : l'orateur du paragraphe est « {nom} », pas {r['depute']['nom']}")
        v, g = votes.get(p.get('id_acteur'), ('absent', None))
        if v != r['cote']:
            erreurs.append(f"{r['id']} : {r['depute']['nom']} a voté « {v} » au scrutin {numero}, raison « {r['cote']} »")
        if g and g != r['depute']['groupe']:
            erreurs.append(f"{r['id']} : groupe au scrutin « {g} », fiche « {r['depute']['groupe']} »")
        jour = racine.find(f'{NS}metadonnees/{NS}dateSeance').text
        r['source'] = {'adresse': f"https://www.assemblee-nationale.fr/dyn/16/comptes-rendus/seance/{cr[:-4]}",
                       'date': f'{jour[:4]}-{jour[4:6]}-{jour[6:8]}', 'extrait': extrait}
    return erreurs


def main(chemin_fiche, chemin_source, chemin_index, chemin_debats, dossier_cr):
    with open(chemin_fiche, encoding='utf-8') as f:
        t = json.load(f)
    numero = t['scrutin']['numero'] if isinstance(t.get('scrutin'), dict) else t.pop('numero')
    erreurs = resoudre(t['raisons'], numero, chemin_index, chemin_debats, dossier_cr)
    if erreurs:
        print('FICHE NON ÉCRITE')
        for e in erreurs:
            print(' ', e)
        sys.exit(1)
    t['scrutin'] = {'legislature': 16, 'numero': numero}
    t['lienScrutin'] = f'https://www.assemblee-nationale.fr/dyn/16/scrutins/{numero}'
    t.setdefault('erratum', None)
    t['empreinte'] = ''
    cles = ['id', 'role', 'rang', 'titre', 'lignes', 'tension', 'sens', 'commission', 'auteur', 'vote', 'scrutin',
            'lienScrutin', 'raisons', 'erratum', 'empreinte', '_notes']
    t = {k: t[k] for k in cles}
    with open(chemin_source, 'w', encoding='utf-8') as f:
        json.dump(t, f, ensure_ascii=False, indent=1)
        f.write('\n')
    remplace = False
    print('écrite (hors du lot)', t['id'], t['role'], t['rang'], numero)
    for r in t['raisons']:
        print(f"  {r['id']} {r['cote']} {len(r['texte'])} car. | extrait {len(r['source']['extrait'])} : {r['source']['extrait'][:90]}…")


if __name__ == '__main__':
    main(*sys.argv[1:6])
