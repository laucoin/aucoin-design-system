/** Dit si un texte contient ce que l'utilisateur cherche, sans tenir compte des accents ni des majuscules. */
export function containsText(text: string, query: string): boolean {
	return simplify(text).includes(simplify(query));
}

function simplify(text: string): string {
	return text
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase();
}
