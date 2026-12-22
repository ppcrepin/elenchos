#!/bin/bash
# Essai du filtre masquer.pl sur des lignes inventées : un nom inventé (accentué, écrit de plusieurs façons), un
# identifiant d'équipe inventé, une adresse, un certificat recopié. Sort en erreur si un morceau du nom, l'identifiant
# ou l'adresse passe, ou si la ligne d'erreur utile d'Apple disparaît.
# Usage : bash jeu/outils/fabrication/essai-masquer.sh
set -e
ici=$(cd "$(dirname "$0")" && pwd)
entree=$(cat <<'L'
error: exportArchive: Invalid Signature. Signed by Hélène Dupré-Lœuvre.
NSLocalizedDescription = "Certificate Apple Distribution: H\U00e9l\U00e8ne Dupr\U00e9-L\U0153uvre (QX7TZ2LM9P) is invalid";
signer HELENE DUPRE-LOEUVRE for QX7TZ2LM9P
Helene Dupre error ; Dupré seul ; DUPR\U00c9 ; Lœuvre ; Loeuvre
teamName = "Hélène Dupré-Lœuvre";
error: certificate MIIFjTCCBHWgAwIBAgIQQ0123456789abcdefABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyz0123456789+/==
<30820594 3082047c a0030201 02020843 0a1b2c3d 4e5f6a7b 8c9d0e1f 2a3b4c5d>
ERROR ITMS-90035: "Invalid Signature. Code object is not signed at all. The binary at path [App.app/Frameworks/Capacitor.framework/Capacitor] contains an invalid signature." contact helene.dupre@exemple.invalid
Created bundle at path '/var/folders/ab/cdefghijklmnop_qrstuvw/T/App_2026-12-22_18-01-02.123.xcdistributionlogs'.
/Users/runner/work/elenchos/elenchos/jeu/ios/App/build/Release/iphoneos/App.app/Frameworks/Cordova.framework/Cordova
error: exportArchive: Team "Hélène Dupré-Lœuvre" does not have permission to create "iOS App Store" provisioning profiles.
Authorization: Bearer eyJhbGciOiJFUzI1NiIsImtpZCI6IkVYRU1QTEUifQ.inventé
L
)
sortie=$(printf '%s\n' "$entree" | MASQUE_NOM="Hélène Dupré-Lœuvre" MASQUE_EQUIPE="QX7TZ2LM9P" perl "$ici/masquer.pl")
printf '%s\n' "$sortie"
echo "---"
echoue=0
for interdit in "Hélène" "H\\U00e9l" "Helene" "HELENE" "Dupr" "DUPR" "uvre" "UVRE" "QX7TZ2LM9P" "exemple.invalid" "MIIFjTCC" "3082047c"; do
  if printf '%s\n' "$sortie" | grep -qiF "$interdit"; then echo "ÉCART : « $interdit » passe"; echoue=1; fi
done
for utile in "ITMS-90035" "does not have permission" "App.app/Frameworks/Capacitor.framework/Capacitor" "xcdistributionlogs" "build/Release/iphoneos/App.app/Frameworks/Cordova.framework/Cordova" "<ligne retirée : nom possible>"; do
  if ! printf '%s\n' "$sortie" | grep -qF "$utile"; then echo "ÉCART : « $utile » a disparu"; echoue=1; fi
done
sans_nom=$(printf '%s\n' "$entree" | MASQUE_NOM="" MASQUE_EQUIPE="" perl "$ici/masquer.pl")
if printf '%s\n' "$sans_nom" | grep -F "Certificate Apple Distribution" | grep -qiF "Dupr"; then echo "ÉCART : sans nom connu, le masque générique ne joue pas"; echoue=1; fi
if printf '%s\n' "$sans_nom" | grep -F "provisioning profiles" | grep -qiF "Dupr"; then echo "ÉCART : sans nom connu, le nom après « Team » passe"; echoue=1; fi
if printf '%s\n' "$sans_nom" | grep -qF "eyJhbGci"; then echo "ÉCART : sans nom connu, le jeton passe"; echoue=1; fi
[ "$echoue" = 0 ] && echo "juste : filtre"
exit "$echoue"
