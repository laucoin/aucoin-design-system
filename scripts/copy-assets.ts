import { cpSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fichiers publiés tels quels à côté des modules : le thème en CSS pur et les icônes, sans le jeu brands
const fontAwesomeSvgs = join(
	dirname(fileURLToPath(import.meta.resolve("@fortawesome/fontawesome-free/package.json"))),
	"svgs",
);
const assets: [string, string][] = [
	["src/theme", "dist/theme"],
	[join(fontAwesomeSvgs, "solid"), "dist/icons/solid"],
	[join(fontAwesomeSvgs, "regular"), "dist/icons/regular"],
];

for (const [source, destination] of assets) {
	cpSync(source, destination, { recursive: true });
}
