<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

1. **Fichier servi** : `jeu/textes/a-ne-pas-ouvrir/lot-test.json` (constante `LOT_EN_LIGNE` de `jeu/src/serveur/textes.ts`, avec `confirmations.json` à côté, 27 clés). Il contient 33 textes : 3 d'entrée, 30 du jour, aucune réserve.
2. **Jours programmés : 30**, rangs 1 à 30 sans trou ni doublon. Le dernier est le jour 30 (T45) : il ouvre le mercredi 20 janvier 2027 à 18h si le jour 1 ouvre le mardi 22 décembre, et se révèle le jeudi 21 à 18h.
3. **Jours 28, 29 et 30 : présents**, T43, T44 et T45 aux rangs 28, 29 et 30, soit des ouvertures à 18h les lundi 18, mardi 19 et mercredi 20 janvier. Le lot ne porte aucune date par jour : elles viennent du rang et du réglage `PREMIER_JOUR` de l'hébergeur.
4. **Statut** : le lot n'a pas de statut par jour, seulement `lot.etat` = `final` pour le lot entier (avec `lancement: true` ; `lot.date` est resté au 2026-12-21). Le détail par texte se lit dans `jeu/textes/a-ne-pas-ouvrir/ETAT.md` (sections des 25 et 26 décembre) et sous `verifications/vague-15/`, `vague-16/`, `vague-17/` et `verifications/recoupement/resultat-14`, `-15`, `-16-2026-12-25.md`. Pour les trois, ETAT.md note : annotation, relevé des votes, recoupement et fidélité faits, écarts de fidélité corrigés, relecture à l'aveugle de reprise à 0 écart, puis entrée avec 0 bloquant et contrôle du serveur OK.
5. **Jour 31 : aucun** dans le lot servi (pas de rang 31) ; ETAT.md dit qu'aucune fiche n'est écrite pour lui. Décisions touchées : aucune.

**Limites** :
- La phrase « ceux des 18, 19 et 20 janvier » est juste pour les heures d'ouverture, mais ETAT.md donne les jours de jeu du 23 décembre au 21 janvier pour un premier jour au 22 : comptés en jours de jeu, ce sont les 19, 20 et 21 janvier.
- Je n'ai pas pu lire le réglage `PREMIER_JOUR` chez l'hébergeur ; avec le 21 décembre, tout recule d'un jour.
- Le statut par texte vient d'ETAT.md, le seul fichier qui diffère de la version qui part. Je n'ai pas rouvert les rapports de vérification eux-mêmes ni relancé un contrôle (lecture seule).
- Je n'ai pas vérifié la phrase sur Apple et le mercredi 30 décembre.
- ETAT.md garde des points faibles connus sur T44 et T45 (lectures hésitantes d'une raison chacune), jugés « rien à remplacer ».
