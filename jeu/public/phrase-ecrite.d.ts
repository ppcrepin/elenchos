// Les types de phrase-ecrite.js, pour le serveur (qui ne lit pas le JavaScript de l'interface) et pour les écrans qui
// l'importent. À tenir avec phrase-ecrite.js : un test vérifie que les deux nomment les mêmes choses
// (tests/socle/raison-ecrite-sans-base.test.ts).

export const SIGNES_MAX: 80;
export const OCTETS_MAX: 320;
export function normaliserPhrase(brut: string): string;
export function signesParPointsDeCode(phrase: string): string[];
export function signes(phrase: string): string[];
export function compterSignes(phrase: string): number;
export function compterOctets(phrase: string): number;
export function longueurPermise(phrase: string): boolean;
