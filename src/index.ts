// Le chemin des icônes est posé avant tout composant : sans lui, Web Awesome irait sur le CDN de Font Awesome
export { setIconBasePath } from "./icons.js";

export { AdsButton } from "./components/button/button.js";
export type {
	AdsButtonAppearance,
	AdsButtonSize,
	AdsButtonType,
	AdsButtonVariant,
} from "./components/button/button-element.js";
export { AdsIcon, type AdsIconVariant } from "./components/icon/icon.js";
export { AdsSpinner } from "./components/spinner/spinner.js";
export { AdsTooltip, type AdsTooltipPlacement } from "./components/tooltip/tooltip.js";
