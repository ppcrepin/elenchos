# Le prix d'une répétition de restauration chez l'hébergeur : ce que dit la page publique

*Lu par l'orchestrateur le 24 décembre 2026, vers 9h30, sur la page publique des prix de l'hébergeur (scalingo.com/pricing), sans rien ouvrir ni payer. Travaux en cours, non relus. Prix hors taxes, estimés par l'hébergeur sur 30 jours, région standard.*

## Ce que dit la page

- **Facturation à la minute.** « All our services are billed by the minute. » La facture du mois compte ce qui a servi, au prorata.
- **La plus petite base PostgreSQL** (« starter 512M », 512 Mo de mémoire, 10 Go de disque) : 7,20 € pour 30 jours, soit environ 1 centime de l'heure.
- **Le plus petit conteneur** (« S », 256 Mo) : 7,20 € pour 30 jours, soit environ 1 centime de l'heure, s'il en faut un pour porter la base d'essai.
- **Toutes les formules** de base de données comprennent des sauvegardes quotidiennes et la « Point-in-time Recovery » pour PostgreSQL : la remise de la base à un instant choisi.

## Ce qu'on en tire, sous réserve

- Une répétition d'une heure ou deux, sur une base de la plus petite taille, coûterait de l'ordre de quelques centimes, si la base d'essai est supprimée tout de suite après.
- Oubliée un mois entier, elle coûterait environ 7,20 € hors taxes, plus un conteneur s'il en faut un.
- Pour que la durée mesurée vaille pour la vraie base, la base d'essai devrait être de la même taille que la vraie. L'équipe ne connaît pas la formule de la vraie base (seul le porteur voit son compte). Les tailles au-dessus coûtent 14,40 €, 28,80 €… pour 30 jours, toujours à la minute.

## Ce qui n'est pas établi

- Si une base d'essai doit être attachée à une application de plus, ou peut l'être à l'application existante sans risque pour elle.
- Ce que fait exactement la « Point-in-time Recovery » : jusqu'où dans le passé, à quelle précision, vers une nouvelle base ou à la place de l'ancienne. C'est une des questions de Juridique à Back-end (D-120, « Ne décide pas »). Si elle remet la base juste avant une panne, le cas « restaurer sans les journaux » (D-119 point 1 a) devient beaucoup moins grave. À établir avant de le présenter de nouveau au porteur.
- La page est une page commerciale, lue une fois. Les prix peuvent changer.

## Suite

- Présenter au porteur la répétition, prix dit d'abord (D-063, D-120 point 2), quand l'outil de restauration existera, ou plus tôt pour la seule mesure de la durée.
- Donner la « Point-in-time Recovery » à Back-end et à Juridique, pour la question des journaux.
