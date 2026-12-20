// Les aides des tests de l'interface sans navigateur (étape 2, travail 2-0). Les modules de l'interface (public/) sont
// des modules JavaScript typés par JSDoc, vérifiés par `tsc -p tsconfig.interface.json` ; les tests du serveur ne les
// importent pas en statique (le serveur n'a pas les types du DOM) : ils les chargent ici, avec la forme qu'ils en
// attendent.

import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const PUBLIC = join(import.meta.dirname, '..', '..', 'public');

/** Un module de public/, chargé tel que WebKit le lirait. Exemple : `await interfaceJs<{ remplir(…): string }>('typo.js')`. */
export async function interfaceJs<T>(chemin: string): Promise<T> {
  return (await import(pathToFileURL(join(PUBLIC, chemin)).href)) as T;
}
