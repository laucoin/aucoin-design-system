import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Contrôle du thème (ADR-006) : chaque --wa-* de couleur, police, arrondi, ombre et focus lit un jeton, chaque --wa-*
// du thème existe encore dans Web Awesome, et chaque paire texte/fond atteint son contraste pour chaque couleur de
// logiciel, en clair et en sombre.

type Declarations = Map<string, string>;

const minimumTextContrast = 4.5;
const minimumBorderContrast = 3;

function read(path: string): string {
	return readFileSync(fileURLToPath(import.meta.resolve(path)), "utf8");
}

function declarationsOf(css: string): Declarations {
	const declarations: Declarations = new Map();
	for (const [, name = "", value = ""] of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
		declarations.set(name, value.trim());
	}
	return declarations;
}

function referencesOf(value: string): string[] {
	return [...value.matchAll(/var\((--[\w-]+)/g)].map(([, name = ""]) => name);
}

const webAwesomeTheme = declarationsOf(read("@awesome.me/webawesome/dist/styles/themes/default.css"));
const themeCss = read("../src/theme/theme.css");
const brandScope = /@scope \(\[data-brand="(\w+)"\]\)[^{]*\{[^{]*\{([^}]*)\}\s*\}/g;
const defaultBrand = "teal";
const brands = new Map<string, Declarations>([[defaultBrand, new Map()]]);
for (const [, brand = "", css = ""] of themeCss.matchAll(brandScope)) brands.set(brand, declarationsOf(css));
const theme = new Map([
	...declarationsOf(themeCss.replaceAll(brandScope, "")),
	...declarationsOf(read("../src/theme/light.css")),
	...declarationsOf(read("../src/theme/dark.css")),
]);
const lightTokens = declarationsOf(read("@laucoin/aucoin-design-tokens/css/tokens.css"));
const darkTokens = new Map([...lightTokens, ...declarationsOf(read("@laucoin/aucoin-design-tokens/css/dark.css"))]);
const errors: string[] = [];

// Valeurs sans jeton possible : formules de survol et d'appui, mot-clé du mode, échelles, formes géométriques
const keptFromWebAwesome = new Set([
	"--wa-color-scheme",
	"--wa-color-mix-hover",
	"--wa-color-mix-active",
	"--wa-font-family-code",
	"--wa-font-size-scale",
	"--wa-font-size-larger",
	"--wa-border-radius-scale",
	"--wa-border-radius-circle",
	"--wa-border-radius-square",
	"--wa-focus-ring-style",
]);
const themedFamily = /^--wa-(color|font|line-height|border-radius|shadow-[sml]$|focus)/;

// Chaque couleur de logiciel des jetons a son bloc, complet et fait de ses seuls jetons
const brandVariable = "--ads-brand-";
for (const token of lightTokens.keys()) {
	const brand = /^--color-role-(?!on-)(\w+)-fill$/.exec(token)?.[1];
	if (brand === undefined) continue;
	const declarations = brand === defaultBrand ? theme : brands.get(brand);
	for (const name of theme.keys()) {
		if (!name.startsWith(brandVariable)) continue;
		const expected = `var(--color-role-${brand}-${name.slice(brandVariable.length)})`;
		if (declarations?.get(name) !== expected) errors.push(`${name}, en ${brand}, doit valoir ${expected}`);
	}
}

const isThemeVariable = /^--(wa|ads)-/;

// Un --wa-* lit un jeton si sa valeur, dans le thème ou sinon dans Web Awesome, ne lit que des jetons existants ou de
// telles variables du thème ; une valeur écrite en dur dans le thème ne passe pas
function readsToken(name: string): boolean {
	const value = theme.get(name) ?? webAwesomeTheme.get(name);
	const references = value === undefined ? [] : referencesOf(value);
	return (
		references.length > 0 &&
		references.every(
			(reference) =>
				keptFromWebAwesome.has(reference) ||
				(isThemeVariable.test(reference) ? readsToken(reference) : lightTokens.has(reference)),
		)
	);
}

for (const name of webAwesomeTheme.keys()) {
	if (themedFamily.test(name) && !keptFromWebAwesome.has(name) && !readsToken(name)) {
		errors.push(
			`${name} ne lit aucun jeton (valeur de Web Awesome ou écrite en dur) : le thème doit le relier à un jeton`,
		);
	}
}

for (const name of theme.keys()) {
	if (name.startsWith("--wa-") && !webAwesomeTheme.has(name)) {
		errors.push(`${name} n'existe pas dans la version de Web Awesome installée`);
	}
}

function resolve(name: string, brand: Declarations, tokens: Declarations): string {
	const value = brand.get(name) ?? theme.get(name) ?? tokens.get(name) ?? "";
	const [reference] = referencesOf(value);
	return reference === undefined ? value : resolve(reference, brand, tokens);
}

// Luminance relative et contraste, selon la définition de WCAG 2.2
const linearThreshold = 0.03928;
const linearDivisor = 12.92;
const gammaOffset = 0.055;
const gammaExponent = 2.4;
const [redWeight, greenWeight, blueWeight] = [0.2126, 0.7152, 0.0722];
const flareLuminance = 0.05;
const hexChannelStarts = [1, 3, 5];
const hexChannelLength = 2;
const hexChannelMaximum = 255;

function luminance(hex: string): number {
	const [red = 0, green = 0, blue = 0] = hexChannelStarts.map((start) => {
		const channel = Number.parseInt(hex.slice(start, start + hexChannelLength), 16) / hexChannelMaximum;
		return channel <= linearThreshold
			? channel / linearDivisor
			: ((channel + gammaOffset) / (1 + gammaOffset)) ** gammaExponent;
	});
	return redWeight * red + greenWeight * green + blueWeight * blue;
}

function contrast(first: string, second: string): number {
	const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
	return ((lighter ?? 0) + flareLuminance) / ((darker ?? 0) + flareLuminance);
}

const surface = "--wa-color-surface-default";
const textPairs: [string, string][] = [
	["--wa-color-text-normal", surface],
	["--wa-color-text-normal", "--wa-color-surface-lowered"],
	["--wa-color-text-quiet", surface],
	["--wa-color-text-quiet", "--wa-color-surface-lowered"],
	["--wa-color-text-link", surface],
	["--wa-color-text-link", "--wa-color-surface-lowered"],
	["--wa-form-control-label-color", "--wa-form-control-background-color"],
	["--wa-form-control-value-color", "--wa-form-control-background-color"],
	["--wa-form-control-hint-color", "--wa-form-control-background-color"],
	["--wa-form-control-placeholder-color", "--wa-form-control-background-color"],
	["--wa-tooltip-content-color", "--wa-tooltip-background-color"],
	["--ads-qr-code-fill", "--ads-qr-code-background"],
];
// Seules les bordures qui délimitent un contrôle doivent ressortir du fond (WCAG 1.4.11) ; les autres sont décoratives
const borderPairs: [string, string][] = [
	["--wa-color-focus", surface],
	["--wa-color-focus", "--wa-color-surface-lowered"],
	["--wa-form-control-border-color", surface],
	["--wa-form-control-border-color", "--wa-color-surface-lowered"],
	["--wa-color-danger-fill-loud", surface],
	["--wa-form-control-activated-color", surface],
	["--wa-form-control-border-color", "--wa-form-control-background-color"],
	["--ads-interactive-border-color", surface],
	["--ads-interactive-border-color", "--wa-color-surface-lowered"],
	["--ads-switch-off-color", surface],
	["--ads-switch-off-color", "--wa-color-surface-lowered"],
	["--ads-switch-thumb-color", "--ads-switch-off-color"],
	["--ads-switch-thumb-color", "--wa-form-control-activated-color"],
	["--ads-switch-thumb-color", "--wa-color-danger-fill-loud"],
];
for (const variant of ["brand", "success", "warning", "danger", "neutral"]) {
	for (const emphasis of ["quiet", "normal", "loud"]) {
		textPairs.push([`--wa-color-${variant}-on-${emphasis}`, `--wa-color-${variant}-fill-${emphasis}`]);
	}
	// Boutons en contour ou sans fond : le texte est posé sur la surface
	textPairs.push([`--wa-color-${variant}-on-quiet`, surface]);
	borderPairs.push([`--wa-color-${variant}-border-loud`, surface]);
	if (variant !== "neutral") borderPairs.push([`--wa-color-${variant}-fill-loud`, "--ads-progress-track-color"]);
}

interface Palette {
	label: string;
	brand: Declarations;
	tokens: Declarations;
}

function checkContrasts(pairs: [string, string][], minimum: number, { label, brand, tokens }: Palette): void {
	for (const [foreground, background] of pairs) {
		const pair = `${foreground} sur ${background}, en ${label}`;
		const foregroundColor = resolve(foreground, brand, tokens);
		const backgroundColor = resolve(background, brand, tokens);
		if (![foregroundColor, backgroundColor].every((color) => /^#[0-9a-f]{6}$/i.test(color))) {
			errors.push(`${pair} : couleur introuvable ou non opaque`);
			continue;
		}
		const ratio = contrast(foregroundColor, backgroundColor);
		if (ratio < minimum) errors.push(`${pair} : ${ratio.toFixed(2)}:1, sous ${String(minimum)}:1`);
	}
}

for (const [name, brand] of brands) {
	for (const palette of [
		{ label: `${name} clair`, brand, tokens: lightTokens },
		{ label: `${name} sombre`, brand, tokens: darkTokens },
	]) {
		checkContrasts(textPairs, minimumTextContrast, palette);
		checkContrasts(borderPairs, minimumBorderContrast, palette);
	}
}

if (errors.length > 0) {
	console.error(errors.join("\n"));
	process.exit(1);
}
console.log(
	"Thème : chaque --wa-* lit un jeton, existe dans Web Awesome et chaque paire atteint son contraste dans chaque couleur",
);
