import { customElementJsxPlugin } from "custom-element-jsx-integration";
import { customElementVuejsPlugin } from "custom-element-vuejs-integration";

// Chaque composant vit dans src/components/<nom>/<nom>.ts, publié en dist/components/<nom>/<nom>.js
/**
 * @param {string} name
 * @param {string} tag
 */
const componentTypePath = (name, tag) => {
	const folder = tag.replace(/^ads-/, "");
	return `./components/${folder}/${folder}.js`;
};

/**
 * Le manifest publié décrit les modules de dist/, seuls livrés dans le package.
 *
 * @param {string} path
 */
const publishedPath = (path) => path.replace(/^src\/(.*)\.ts$/, "dist/$1.js");

const publishedPathsPlugin = {
	name: "published-paths",
	/** @param {{ customElementsManifest: { modules: { path: string, exports?: { declaration: { module?: string } }[] }[] } }} context */
	packageLinkPhase({ customElementsManifest }) {
		for (const module of customElementsManifest.modules) {
			module.path = publishedPath(module.path);
			for (const { declaration } of module.exports ?? []) {
				if (declaration.module) declaration.module = publishedPath(declaration.module);
			}
		}
	},
};

export default {
	globs: ["src/**/*.ts"],
	exclude: ["src/**/*.stories.ts", "src/**/*.test.ts", "src/docs/**", "src/testing/**"],
	outdir: ".",
	litelement: true,
	plugins: [
		publishedPathsPlugin,
		customElementJsxPlugin({ outdir: "dist", fileName: "jsx.d.ts", componentTypePath }),
		customElementVuejsPlugin({ outdir: "dist", fileName: "vue.d.ts", componentTypePath }),
	],
};
