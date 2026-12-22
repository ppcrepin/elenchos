#!/usr/bin/perl
# Filtre les journaux d'Apple (xcodebuild, IDEDistribution, altool) avant de les afficher dans le journal de GitHub,
# qui est public comme le dépôt. Le certificat de signature porte le nom du titulaire du compte : rien de ce nom, ni
# de l'identifiant de son équipe, ni d'une adresse, ni du contenu d'un certificat ne doit sortir.
#
# Usage : MASQUE_NOM="…" MASQUE_EQUIPE="…" perl masquer.pl < journal
#   MASQUE_NOM     le nom tel que le porte le certificat (« Prénom Nom »), lu dans la signature de l'application ;
#                  peut être vide (avant que l'application existe) : seuls les masques génériques jouent alors.
#   MASQUE_EQUIPE  l'identifiant d'équipe (dix signes), ou vide.
# Ce qui est fait, ligne par ligne, dans cet ordre (les masques passent avant la coupe) :
#   - une ligne qui nomme une personne ou une équipe (common name, subject, team name, CN=, OU=…) est remplacée par
#     « <ligne retirée : nom possible> » : on sait qu'il y avait quelque chose, sans le lire ;
#   - une longue suite base64 (60 signes et plus, peu de « / », pour ne pas prendre les chemins de fichiers) ou
#     hexadécimale (par groupes de huit) devient « <suite retirée> » : elle pourrait recopier un certificat ;
#   - les adresses, puis tout jeton après « Bearer », puis le nom (tel quel, puis mot par mot, quelle que soit
#     l'écriture des lettres accentuées : « é », \U00e9, sans accent, capitales), puis l'identifiant d'équipe, puis
#     tout nom après « Apple Distribution: » et ses variantes, puis tout nom entre guillemets après « Team » (forme
#     d'un message de xcodebuild, qui peut sortir avant que le nom soit connu), puis tout identifiant de dix lettres
#     capitales ou chiffres ;
#   - la ligne est coupée à 4 000 signes.
# Essai : jeu/outils/fabrication/essai-masquer.sh (lignes inventées, nom inventé).
use strict;
use warnings;

my $nom = defined $ENV{MASQUE_NOM} ? $ENV{MASQUE_NOM} : "";
my $equipe = defined $ENV{MASQUE_EQUIPE} ? $ENV{MASQUE_EQUIPE} : "";
my @motifs;
if (length $nom > 2) {
  push @motifs, qr/\Q$nom\E/i;
  my $tout = join ".{0,12}?", map { quotemeta } grep { length } split /[^A-Za-z0-9]+/, $nom;
  push @motifs, qr/$tout/i if length($tout) > 2;
  for my $mot (split /[\s\-]+/, $nom) {
    my @bouts = grep { length } split /[^A-Za-z0-9]+/, $mot;
    next if length(join "", @bouts) < 4;
    my $r = join ".{0,12}?", map { quotemeta } @bouts;
    push @motifs, qr/$r/i;
  }
}
push @motifs, qr/\Q$equipe\E/i if length $equipe > 2;

my $personne = qr/common ?name|subject|team ?name|teamname|provider ?name|full ?name|user ?name|first ?name|last ?name|display ?name|given ?name|family ?name|\bCN=|\bOU=/i;
while (my $l = <STDIN>) {
  if ($l =~ $personne) { print "<ligne retirée : nom possible>\n"; next; }
  $l =~ s{([A-Za-z0-9+/=]{60,})}{ (($1 =~ tr!/!!) * 12 <= length $1) ? "<suite retirée>" : $1 }ge;
  $l =~ s/(?:\b[0-9A-Fa-f]{8}\b\s*){6,}/<suite retirée>/g;
  $l =~ s/[\w.%+-]+@[\w.-]+\.\w+/<adresse masquée>/g;
  $l =~ s/\b(bearer\s+)\S+/$1<jeton retiré>/gi;
  $l =~ s/$_/<masqué>/g for @motifs;
  $l =~ s/((?:Apple|iPhone|Mac) (?:Distribution|Development|Developer)[^:\n]*): [^,)"\n]*/$1: <nom masqué>/g;
  $l =~ s/\b([Tt]eam) "[^"\n]*"/$1 "<nom masqué>"/g;
  $l =~ s/\b[A-Z0-9]{10}\b/<identifiant masqué>/g;
  chomp $l;
  print substr($l, 0, 4000), "\n";
}
