import { projects, projectTitle } from "@/lib/projects";
import { photos } from "@/lib/photos";

// llms.txt généré à partir des données du site : les compteurs et la liste
// des réalisations restent justes à chaque ajout, sans rien à mettre à jour.
const BASE = "https://portfolio-meddy-gironcelle.vercel.app";

export const dynamic = "force-static";

export function GET() {
  const realisations = projects
    .map((p) => `- [${projectTitle(p, "fr")}](${BASE}/realisations/${p.slug}) : ${p.type}`)
    .join("\n");

  const body = `# Portfolio de Meddy Gironcelle

> Portfolio de Meddy Gironcelle, diplômé d'un Master 2 Information et communication de l'Université de La Réunion (France). Il cherche un poste en communication à La Réunion. Le site présente des visuels conçus en stage, une galerie de photographies de paysage et un jeu qui retrace son parcours. Il ne vend rien.

Ce fichier aide les assistants et moteurs de recherche à comprendre et citer ce site. Langue : français.

## Identité
- Nom : Meddy Gironcelle
- Domaines : réseaux sociaux, création graphique, rédaction, photographie
- Formation : Master 2 Sciences de l'information et de la communication, parcours Communication, Culture et Médias, mention Bien (Université de La Réunion, 2025 à 2026). Licence Information-Communication, mention Bien (2021 à 2024)
- Stages : EDF Réunion (communication, 2026), Chambre de Métiers et de l'Artisanat de La Réunion (communication, 2026), RTL Réunion (rédaction, 2024 à 2025), Antenne Réunion (journalisme, 2023)
- Contact : gironcellemeddy@gmail.com
- LinkedIn : https://www.linkedin.com/in/meddy-gironcelle-5337a02a4
- Instagram : https://www.instagram.com/meddy.gir_974/

## Pages principales
- [Accueil](${BASE}/) : présentation, savoir-faire, réalisations, parcours, photographie, contact et jeu
- [Photographie](${BASE}/photographie) : ${photos.length} photographies de paysage, retouchées sous Lightroom
- [CV (PDF)](${BASE}/cv-meddy-gironcelle.pdf)

## Réalisations (${projects.length})
${realisations}

## Informations légales
- [Mentions légales](${BASE}/mentions-legales)
- [Politique de confidentialité](${BASE}/confidentialite)

## Réutilisation
Les textes peuvent être résumés et cités avec attribution à Meddy Gironcelle et un lien vers la page source. Les photographies et les réalisations sont protégées par le droit d'auteur : pas de reproduction sans autorisation.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
