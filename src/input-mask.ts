const slots: Partial<Record<string, RegExp>> = {
	"9": /^[0-9]$/,
	a: /^\p{L}$/u,
	"*": /^[\p{L}0-9]$/u,
};

const examples: Partial<Record<string, string>> = { "9": "0", a: "A", "*": "X" };

/**
 * Met un texte en forme : garde les caractères que le masque attend, ajoute ses séparateurs, ignore le reste.
 *
 * @param mask - `9` un chiffre, `a` une lettre, `*` une lettre ou un chiffre ; tout autre caractère est un séparateur.
 */
export function applyMask(text: string, mask: string): string {
	let remaining = Array.from(text);
	let formatted = "";
	let separators = "";
	let typedSeparators = "";
	for (const symbol of mask) {
		const slot = slots[symbol];
		if (!slot) {
			// Un « 3 » saisi seul sous « +33 9 » est la valeur, pas un morceau de l'indicatif
			if (typedSeparators === separators && remaining[0] === symbol) {
				typedSeparators += symbol;
				remaining = remaining.slice(1);
			}
			separators += symbol;
			continue;
		}
		const index = remaining.findIndex((character) => slot.test(character));
		if (index === -1) return formatted + typedSeparators;
		formatted += separators + (remaining[index] ?? "");
		separators = "";
		typedSeparators = "";
		remaining = remaining.slice(index + 1);
	}
	return formatted + typedSeparators;
}

/**
 * Met un texte en forme, avec les séparateurs de la fin dès que tous les caractères attendus sont là : `(12` devient
 * `(12)` sous `(99)`.
 */
export function completeMask(text: string, mask: string): string {
	const { body, ending } = splitMask(mask);
	const formatted = applyMask(text, body);
	const isFilled = body !== "" && new RegExp(`^${patternOf(body)}$`, "u").test(formatted);
	return isFilled ? formatted + ending : applyMask(text, mask);
}

function splitMask(mask: string): { body: string; ending: string } {
	const symbols = Array.from(mask);
	const bodyLength = symbols.findLastIndex((symbol) => symbol in slots) + 1;
	return { body: symbols.slice(0, bodyLength).join(""), ending: symbols.slice(bodyLength).join("") };
}

/** Place du curseur une fois le texte mis en forme : après le même caractère saisi. */
export function maskedCaret(text: string, caret: number, mask: string): number {
	return applyMask(text.slice(0, caret), mask).length;
}

/**
 * Expression régulière d'une valeur complète, pour l'attribut natif `pattern`. Les séparateurs de la fin peuvent manquer :
 * l'utilisateur peut les effacer.
 */
export function maskPattern(mask: string): string {
	const { body, ending } = splitMask(mask);
	const optionalEnding = Array.from(ending).reduceRight((rest, symbol) => `(?:${patternOf(symbol)}${rest})?`, "");
	return patternOf(body) + optionalEnding;
}

function patternOf(mask: string): string {
	const sources: Partial<Record<string, string>> = { "9": "[0-9]", a: "\\p{L}", "*": "[\\p{L}0-9]" };
	return Array.from(mask, (symbol) => sources[symbol] ?? escapeForPattern(symbol)).join("");
}

function escapeForPattern(character: string): string {
	return /[\p{L}\p{N}]/u.test(character) ? character : `\\u{${(character.codePointAt(0) ?? 0).toString(16)}}`;
}

/** Le masque tel qu'un utilisateur le lit : `99 99` devient `00 00`. */
export function maskExample(mask: string): string {
	return Array.from(mask, (symbol) => examples[symbol] ?? symbol).join("");
}
