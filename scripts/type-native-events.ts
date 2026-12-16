// Les générateurs donnent le type CustomEvent à tous les événements d'un composant, même à ceux du navigateur.
import { readFileSync, writeFileSync } from "node:fs";

const nativeEvents = {
	click: "MouseEvent",
	input: "InputEvent",
	change: "Event",
	focus: "FocusEvent",
	blur: "FocusEvent",
	invalid: "Event",
};

for (const path of ["dist/jsx.d.ts", "dist/vue.d.ts"]) {
	let types = readFileSync(path, "utf8");
	for (const [name, type] of Object.entries(nativeEvents)) {
		types = types.replaceAll(`on${name}?: (e: CustomEvent<never>)`, `on${name}?: (e: ${type})`);
	}
	writeFileSync(path, types);
}
