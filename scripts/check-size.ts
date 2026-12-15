import { globSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { gzipSync } from "node:zlib";

// Taille gzip de chaque entrée du package construit, avec les modules du package qu'elle importe,
// sans ses dépendances
const budgets = JSON.parse(readFileSync("size-budget.json", "utf8")) as Record<string, number>;
const relativeImport = /from\s+["'](\.{1,2}\/[^"']+)["']|import\s+["'](\.{1,2}\/[^"']+)["']/g;

function moduleGraph(path: string, seen = new Set<string>()): Set<string> {
	if (seen.has(path)) return seen;
	seen.add(path);
	if (path.endsWith(".js")) {
		for (const [, from, sideEffect] of readFileSync(path, "utf8").matchAll(relativeImport)) {
			moduleGraph(join(dirname(path), from ?? sideEffect ?? ""), seen);
		}
	}
	return seen;
}

const errors: string[] = [];

// Une entrée JS ou un composant ajouté au package sans budget échoue aussi
const packageJson = JSON.parse(readFileSync("package.json", "utf8")) as {
	exports: Record<string, string | Record<string, string>>;
};
const entries = Object.values(packageJson.exports)
	.map((target) => (typeof target === "object" ? target.default : undefined))
	.filter((path): path is string => path !== undefined && !path.includes("*"))
	.map((path) => path.replace(/^\.\//, ""));
// L'entrée d'un composant porte le nom de son dossier ; ses autres modules comptent dans le sien
const components = globSync("dist/components/*/*.js").filter(
	(path) => basename(path, ".js") === basename(dirname(path)),
);
for (const entry of [...entries, ...components]) {
	if (!(entry in budgets)) errors.push(`${entry} : aucun budget dans size-budget.json`);
}
for (const [entry, budget] of Object.entries(budgets)) {
	const source = [...moduleGraph(entry)].map((path) => readFileSync(path, "utf8")).join("\n");
	const size = gzipSync(source).length;
	const line = `${entry} : ${String(size)} o gzip, budget ${String(budget)} o`;
	if (size > budget) errors.push(line);
	else console.log(line);
}

if (errors.length > 0) {
	console.error(`Budget dépassé :\n${errors.join("\n")}`);
	process.exit(1);
}
