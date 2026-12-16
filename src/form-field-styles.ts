import { css } from "lit";

/** Styles communs aux champs, après ceux de Web Awesome. */
export const formFieldStyles = css`
	:host {
		/* Un lecteur d'écran annonce déjà « obligatoire », sans lire « étoile » dans le libellé */
		--wa-form-control-required-content: "*" / "";

		min-inline-size: 0;
		font-family: var(--wa-font-family-body);
	}

	:host([hidden]) {
		display: none;
	}

	/* Un libellé long passe à la ligne, et garde son astérisque avec son dernier mot */
	[part~="form-control-label"].has-label {
		display: block;
		overflow-wrap: anywhere;
	}

	:host([without-label]) :is([part~="form-control-label"], #label) {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		margin: 0;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	/* La charte ne descend jamais sous x-small, même pour un petit champ */
	[part~="hint"],
	ads-field-error {
		font-size: var(--wa-font-size-xs);
		overflow-wrap: anywhere;
	}
`;

/** Styles du cadre d'un champ de saisie : survol, lecture seule, désactivé et erreur. */
export const fieldBoxStyles = css`
	:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]) {
		--wa-form-control-border-radius: var(--wa-border-radius-s);
	}

	@media (hover: hover) {
		:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]):hover {
			--wa-form-control-border-color: var(--wa-color-text-normal);
		}
	}

	:host([readonly]) :is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]) {
		--wa-form-control-background-color: var(--wa-color-surface-lowered);
		--wa-form-control-border-style: dashed;
	}

	:host(:is(:state(user-invalid), [error]:not([error=""])))
		:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]) {
		--wa-form-control-border-color: var(--wa-color-danger-fill-loud);
		--wa-form-control-border-width: var(--wa-border-width-m);
	}

	:host(:disabled) :is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]):has(:disabled) {
		--wa-form-control-background-color: var(--ads-disabled-fill);
		--wa-form-control-border-color: var(--ads-disabled-border);
		--wa-form-control-value-color: var(--ads-disabled-content);
		--wa-form-control-placeholder-color: var(--ads-disabled-content);

		opacity: 1;
	}

	/* Cible d'au moins 24 pixels, même dans un petit champ (WCAG 2.5.8) */
	:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]) button {
		min-inline-size: var(--wa-space-l);
		min-block-size: var(--wa-space-l);
	}

	/* Couleurs forcées : un contour transparent y devient visible, chaque champ semblerait avoir le focus */
	@media (forced-colors: active) {
		:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]):not(:focus-within) {
			outline: none;
		}

		:host(:disabled) :is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]):has(:disabled) {
			--wa-form-control-border-color: GrayText;
			--wa-form-control-value-color: GrayText;
		}
	}
`;
