import { setIconPath } from "@awesome.me/webawesome/dist/utilities/base-path.js";

/** Dossier servi par l'application par défaut, tant que `setIconBasePath` n'a pas été appelé. */
const defaultIconBasePath = "/icons";

// Sans chemin réglé, Web Awesome irait chercher les icônes sur le CDN de Font Awesome : jamais de CDN
setIconPath(defaultIconBasePath);

/**
 * Règle l'adresse où l'application sert les SVG de Font Awesome Free : les dossiers `solid/` et `regular/` de
 * `@fortawesome/fontawesome-free/svgs`, sans `brands/`. Par défaut : `/icons`.
 *
 * À appeler avant d'afficher la première icône ; une icône déjà affichée garde son ancienne adresse.
 *
 * @param url - Adresse du dossier, absolue (`/assets/icons`) ou relative à la page (`icons`), sans `/` final.
 */
export function setIconBasePath(url: string): void {
	setIconPath(url);
}
