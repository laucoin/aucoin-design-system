const REPOSITORY = "https://github.com/laucoin/aucoin-design-system/blob/main";

/**
 * Réécrit les liens relatifs d'un fichier Markdown du dépôt vers GitHub : affiché dans Storybook, un lien relatif
 * pointerait vers une page qui n'existe pas.
 */
export function withGitHubLinks(markdown: string, folder: string): string {
	return markdown.replace(/\]\((?!https?:|#|mailto:)([^)]+)\)/g, (_link, path: string) => {
		const base = folder === "" ? REPOSITORY : `${REPOSITORY}/${folder}`;
		return `](${base}/${path})`;
	});
}
