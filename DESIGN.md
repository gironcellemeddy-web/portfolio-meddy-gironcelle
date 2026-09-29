# DESIGN.md

Référence unique de la direction du portfolio. Toute modification du site
respecte ce fichier. Un choix absent d'ici y est ajouté avant d'être appliqué.

## Direction

Un portfolio éditorial et sobre, qui montre le travail avant l'effet, pour
convaincre un recruteur en communication de m'écrire.

Références retenues :
- jessbayer.com : grandes typographies, beaucoup d'air, peu d'ornements.
- Modèle « Jack, 3D Creator » : fond noir profond, titres très grands en Kanit.

Action principale : m'écrire (lien email). Action secondaire : télécharger le CV.

## Couleurs

Toutes les couleurs passent par des variables CSS (`src/app/globals.css`).
Aucune couleur écrite en dur dans les composants, sauf dans le jeu Pac-CV qui
a sa propre palette scopée.

| Rôle | Variable | Thème sombre (défaut) | Thème clair |
|---|---|---|---|
| Principale : fond | `--paper` | `#0C0C0C` | `#F5F4EF` |
| Principale : texte | `--ink` | `#D7E2EA` | `#0C0C0E` |
| Accent : braise | `--ember` | `#FF6A2B` | `#EF5A17` |
| Accent pour du texte | `--ember-text` | `#FF8A55` (8,4:1) | `#C2410C` (4,7:1) |
| Neutre : surface | `--surface` | `#141416` | `#FFFFFF` |
| Neutre : texte secondaire | `--muted` | `#98A1A9` (7,5:1) | `#6C6A63` (4,9:1) |
| Neutre : texte discret | `--muted-2` | `#8A9199` (6,1:1) | `#6B6961` (5,0:1) |
| Neutre : lignes | `--line` | `#232329` | `#E6E4DC` |
| Fond des tuiles de logos | `--logo-tile` | `#FFFFFF` | `#FFFFFF` |
| Teinte du métal liquide | `--metal-tint` | `#FFFFFF` (argent) | `#FFFFFF`, assombri par `--metal-filter` |

Règles :
- Un seul accent, la braise. Pas de bleu, pas de violet, pas de rose.
- Aucun dégradé décoratif. La braise ne sert qu'aux liens au survol, au point
  du monogramme et au bouton principal au survol.
- Les tuiles de logos restent blanches dans les deux thèmes : les logos des
  organismes gardent leurs couleurs officielles.
- Tout texte respecte 4,5:1 minimum sur son fond (3:1 pour les titres).

## Typographie

Deux polices, servies depuis le site (`next/font`, aucun appel externe).

- **Kanit** : titres, navigation, boutons. Graisses 500 et 900.
- **Geist** : texte courant, légendes, surtitres. Graisses 400 et 500.

Exception unique : la police pixel « Press Start 2P » reste réservée à
l'intérieur du jeu Pac-CV, qui est un objet à part.

Échelle (classes dans `globals.css`) :

| Classe | Usage | Taille |
|---|---|---|
| `.t-display` | Nom dans l'accueil | clamp(2.4rem, 9vw, 10.5rem) |
| `.t-h1` | Titre de page | clamp(2.6rem, 10vw, 9rem) |
| `.t-h2` | Titre de section | clamp(2.2rem, 6.5vw, 5rem) |
| `.t-h3` | Sous-titre, intitulé | clamp(1.15rem, 2.2vw, 2rem) |
| `.t-body-l` | Paragraphe mis en avant | clamp(1rem, 1.6vw, 1.25rem) |
| `.t-body` | Texte courant | 0.95rem |
| `.eyebrow` | Surtitre, légende | 0.75rem, Geist 500, capitales, espacé |
| `.t-numeral` | Numéros des savoir-faire | clamp(2.8rem, 9vw, 120px) |

## Formes

- **Un seul rayon d'arrondi : 6 px** (`--radius`). Boutons, cartes, images,
  tuiles, champs, badges, boutons-icônes : tout utilise ce rayon. Plus aucune
  pilule, plus aucun cercle d'interface.
- Espacements réguliers : multiples de **4 px** à l'intérieur des composants
  (4, 8, 12, 16, 24), multiples de **8 px** entre les blocs (16, 24, 32, 48,
  64). Sections : 96 px sur mobile, 128 px sur ordinateur.
- Boutons : **un principal** (`.btn-primary`, fond encre, texte papier) et
  **un secondaire** (`.btn-secondary`, contour encre). Pas d'autre variante.

## Icônes

Un seul jeu : **Lucide**, trait 1,75, tailles 16 px (dans le texte) et 20 px
(boutons-icônes). Aucun emoji dans l'interface. Les réseaux sociaux sont
écrits en toutes lettres (« Instagram », « LinkedIn ») plutôt qu'en logos, qui
n'existent pas dans Lucide.

## Mouvement

Seules animations autorisées :
1. Apparition douce au défilement : montée de 16 px, 0,7 s, une seule fois.
2. Retour visuel au survol et au clic : couleur ou opacité, 200 ms.
3. Fondu enchaîné du diaporama photo : 1 s.
4. Le nom de l'accueil en métal liquide : lent, discret, seule signature animée.
5. Le jeu Pac-CV, qui est interactif par nature.

Interdits : effets magnétiques, cartes qui s'inclinent, texte lettre par
lettre, parallaxe, éléments qui rebondissent ou clignotent, halo qui suit le
curseur, zoom lent automatique, fonds animés.

Le réglage système « réduire les animations » coupe tout, métal compris.

## Ton des textes

- **Vouvoiement** pour s'adresser au visiteur. **« Je »** pour parler de moi.
- Phrases courtes : 20 mots au maximum. Une idée par phrase.
- Chaque texte dit un fait : ce que j'ai fait, pour qui, avec quel outil.
- Ponctuation : **aucun tiret long (—) ni tiret moyen (–)**, aucun trait
  d'union utilisé comme ponctuation. On utilise le point, la virgule, les
  deux-points.
- Pas de liste de trois adjectifs ou de trois verbes pour faire joli.
- Aucun emoji.

Mots et formules à ne jamais utiliser : transformer, booster, libérer,
potentiel, solution, tout-en-un, synergie, innovant, sublimer, immersif,
unique, passionnant, « donner vie », « au service de », « pensé pour »,
« donner de la voix », « créatif » employé seul pour se définir.

Aucun chiffre, avis, client ou logo sans preuve confirmée.
