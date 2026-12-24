# Votre contrôle, dans Scalingo

Il vérifie que la coupure par lien marchera le jour où il la faudra.

Je vous écris dès que je l'ai envoyée à Scalingo. Je ne vois pas la suite : c'est vous qui la voyez. Attendez que l'installation soit finie dans l'onglet **Deployments** ▲, puis cinq minutes de plus.

1. Ouvrez l'onglet **Logs** ▲, comme le 23 décembre.
2. Appuyez sur Ctrl+F et tapez « roles prets ». S'il y en a plusieurs, prenez la ligne la plus basse.
3. Tapez « coupure » à la place. Sous la ligne « roles prets », aucune ligne trouvée ne doit contenir aussi « erreur ». S'il n'y en a pas, c'est bon : écrivez-moi « contrôle fait ».
4. S'il y en a une, redémarrez le serveur (bouton **Restart** ▲), attendez cinq minutes, puis refaites les gestes 1 à 3. Jamais de redémarrage entre 17h30 et 18h30 : attendez 18h30. Si une telle ligne revient, recopiez-moi cette seule ligne, rien d'autre du journal.

Si vous ne trouvez pas « roles prets », cherchez « repli ». Si vous le trouvez, il n'y a rien à contrôler : écrivez-le-moi. Sinon, suivez la note, au geste 1.

▲ : un mot d'écran que je n'ai pas pu vérifier. Si votre écran dit autre chose, suivez l'écran.

---

*Hors message. Texte du Vérificateur (`rapports/annonce-chrome-24-verificateur.md`, correction 2), mot pour mot. Part avec le message « c'est envoyé », précédé d'une ligne : « Je viens de l'envoyer à Scalingo, à [heure]. » Renvois : `docs/etape-6/sortie/note-mise-en-ligne.md`, « Le contrôle après chaque mise en ligne ».*
