"""Repasse les extraits déjà écrits avec la lecture corrigée (saut de ligne = espace).
Usage : python3 -I respacer.py <lot-source.json> <dossier des comptes rendus XML> <outils/ajouter.py> [--ecrire]
Pour chaque extrait : retrouve le paragraphe (ancienne lecture, sans espace aux sauts de ligne), puis recopie le même
passage avec la nouvelle lecture. Affiche chaque extrait qui change ; n'écrit qu'avec --ecrire."""
import importlib.util, json, os, re, sys
import xml.etree.ElementTree as ET
spec = importlib.util.spec_from_file_location('ajouter', sys.argv[3]); A = importlib.util.module_from_spec(spec); spec.loader.exec_module(A)
NS = A.NS
src = json.load(open(sys.argv[1], encoding='utf-8'))
MARQUE = '\x00'

def marque(e):
    m = []
    def suivre(x):
        if x.tag.split('}')[-1] == 'br':
            m.append(MARQUE)
        if x.text: m.append(x.text)
        for c in x:
            suivre(c)
            if c.tail: m.append(c.tail)
    suivre(e)
    s = ''.join(m).replace('\u2019', "'").replace('\u00a0', ' ').replace('\u202f', ' ')
    return re.sub(r'\s+', ' ', s).strip()

caches, changes, introuvables = {}, 0, []
for t in src['textes']:
    for r in t['raisons']:
        ex0 = r['source']['extrait']
        ex = re.sub(r'\s+', ' ', ex0.replace('\u2019', "'").replace('\u00a0', ' ').replace('\u202f', ' ')).strip()
        cr = r['source']['adresse'].rsplit('/', 1)[-1] + '.xml'
        if cr not in caches:
            caches[cr] = [marque(p.find(NS + 'texte')) for p in ET.parse(os.path.join(sys.argv[2], cr)).getroot().iter(NS + 'paragraphe') if p.find(NS + 'texte') is not None]
        trouve = None
        for m in caches[cr]:
            ancien = m.replace(MARQUE, '')
            # positions de l'ancien texte dans le texte marqué
            pos = [k for k, ch in enumerate(m) if ch != MARQUE]
            i = ancien.find(ex)
            if i >= 0:
                j = i + len(ex)
                morceau = m[pos[i]:pos[j - 1] + 1]
                nouveau = re.sub(r' {2,}', ' ', morceau.replace(MARQUE, ' ')).strip()
                trouve = nouveau
                break
        if trouve is None:
            introuvables.append(f"{t['id']} {r['id']}")
            continue
        if trouve != ex:
            changes += 1
            k = next(k for k in range(min(len(ex), len(trouve))) if ex[k] != trouve[k]) if any(a != b for a, b in zip(ex, trouve)) else min(len(ex), len(trouve))
            print(f"{t['id']} {r['id']} : …{ex[max(0,k-20):k+20]}… → …{trouve[max(0,k-20):k+21]}…")
            r['source']['extrait'] = trouve
print(changes, 'extraits changés ;', 'introuvables :', introuvables or 'aucun')
if '--ecrire' in sys.argv:
    with open(sys.argv[1], 'w', encoding='utf-8') as f:
        json.dump(src, f, ensure_ascii=False, indent=1); f.write('\n')
    print('écrit')
