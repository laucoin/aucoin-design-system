import { css } from "lit";

/** Apparence d'`ads-button` par-dessus `wa-button`, que le thème alimente déjà. */
export const buttonStyles = css`
	:host {
		position: relative;
		display: inline-flex;
		max-width: 100%;
		vertical-align: middle;
	}

	:host([block]) {
		display: flex;
	}

	:host([hidden]) {
		display: none;
	}

	wa-button {
		flex: 1;
		min-width: 0;
		font-family: var(--wa-font-family-heading);
	}

	/* Un libellé long passe à la ligne au lieu de déborder (WCAG 1.4.10) */
	wa-button::part(button) {
		height: auto;
		min-height: var(--wa-form-control-height);
		white-space: normal;
	}

	wa-button[disabled] {
		opacity: 1;
	}

	wa-button[disabled]::part(button) {
		color: var(--ads-disabled-content);
	}

	wa-button[disabled][appearance="accent"]::part(button) {
		background-color: var(--ads-disabled-fill);
	}

	wa-button[disabled][appearance="outlined"]::part(button) {
		border-color: var(--ads-disabled-border);
	}

	/* Un lien en chargement ne s'ouvre pas non plus au clic du milieu */
	wa-button[loading]::part(button) {
		pointer-events: none;
	}

	@media (prefers-reduced-motion: reduce) {
		wa-button::part(spinner) {
			--speed: 0s;
			--indicator-color: transparent;
			--track-color: currentColor;
		}
	}
`;
