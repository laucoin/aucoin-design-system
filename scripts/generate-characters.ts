import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { format, resolveConfig } from "prettier";

// Dessins et gestes des personnages, écrits dans le package depuis les jetons : aucun chargement à l'affichage.
// Avec --check, échoue si le module n'est plus celui des jetons installés
const names = ["athena", "hephaestus", "hermes", "nemesis"];
const output = "src/components/character/character-drawings.ts";

// Au-delà de 5 secondes, une animation qui démarre seule devrait pouvoir s'arrêter depuis la page (WCAG 2.2.2)
const cycles: Partial<Record<string, number>> = { athena: 2, hephaestus: 1, hermes: 1, nemesis: 1 };
const endlessGesture = /(animation:[^;]*?--motion-duration-character-(\w+)\)(?: \/ (\d+))?[^;]*?)infinite/g;

const hexColor = /#[0-9a-f]{6}/gi;
const drawingFrame = /^<svg[^>]*viewBox="0 0 120 120"[^>]*>/;

function readToken(path: string): string {
	return readFileSync(fileURLToPath(import.meta.resolve(`@laucoin/aucoin-design-tokens/${path}`)), "utf8");
}

/** Un geste plus court que le cycle de son personnage s'y répète : tous s'arrêtent ensemble, à la fin d'un cycle. */
function limitGestures(gestures: string): string {
	const limited = gestures.replaceAll(
		endlessGesture,
		(_gesture, start: string, name: string, perCycle = "1") => start + String((cycles[name] ?? 1) * Number(perCycle)),
	);
	if (limited.includes("infinite")) throw new Error("Un geste des jetons est sans fin");
	return limited;
}

/** Un seul dessin pour les deux modes : chaque couleur qui change suit le mode du conteneur. */
function mergeModes(name: string): string {
	const light = readToken(`svg/light/${name}.svg`);
	const dark = readToken(`svg/dark/${name}.svg`);
	if (light.replaceAll(hexColor, "") !== dark.replaceAll(hexColor, "")) {
		throw new Error(`${name} : les dessins clair et sombre n'ont plus les mêmes formes`);
	}
	if (!drawingFrame.test(light)) throw new Error(`${name} : le cadre du dessin n'est plus « 0 0 120 120 »`);
	const darkColors = dark.match(hexColor) ?? [];
	let position = 0;
	const merged = light.replaceAll(hexColor, (lightColor) => {
		const darkColor = darkColors[position++] ?? lightColor;
		return darkColor === lightColor ? lightColor : `light-dark(${lightColor}, ${darkColor})`;
	});
	return merged.replace(drawingFrame, "").replace(/<\/svg>\s*$/, "");
}

const drawings = names.map((name) => `${name}: svg\`${mergeModes(name)}\`,`).join("\n");
const source = `// Généré depuis les jetons par « pnpm generate-characters » : ne pas modifier à la main
import { css, svg } from "lit";

export const characterGestures = css\`${limitGestures(readToken("css/characters.css"))}\`;

export const characterDrawings = {
${drawings}
};
`;
const generated = await format(source, { ...(await resolveConfig(output)), filepath: output });

if (!process.argv.includes("--check")) {
	writeFileSync(output, generated);
} else if (readFileSync(output, "utf8") !== generated) {
	console.error(`${output} n'est plus celui des jetons : lancer « pnpm generate-characters »`);
	process.exit(1);
}
