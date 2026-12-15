// Le chemin des icônes est posé avant tout composant : sans lui, Web Awesome irait sur le CDN de Font Awesome
export { setIconBasePath } from "./icons.js";

export {
	AdsButton,
	type AdsButtonAppearance,
	type AdsButtonSize,
	type AdsButtonType,
	type AdsButtonVariant,
} from "./components/button/button.js";
export { AdsIcon, type AdsIconVariant } from "./components/icon/icon.js";
export { AdsSpinner } from "./components/spinner/spinner.js";
