import { readFileSync } from "node:fs";

// Chaque entrée JS du package construit s'importe dans Node, sans DOM : le rendu serveur reste possible
interface PackageJson {
	name: string;
	exports: Record<string, string | Record<string, string>>;
}

const packageJson = JSON.parse(readFileSync("package.json", "utf8")) as PackageJson;
const entries = Object.entries(packageJson.exports)
	.filter(([path, target]) => !path.includes("*") && typeof target === "object" && "default" in target)
	.map(([path]) => path.replace(/^\./, packageJson.name));

for (const entry of entries) {
	await import(entry);
	console.log(`${entry} : importé sans DOM`);
}
