import { css } from "lit";

/** Styles communs à la case, au bouton radio et à l'interrupteur, après ceux du cadre. */
export const toggleFieldStyles = css`
	/* Avec son libellé, la cible atteint la hauteur d'un contrôle ; le libellé reste aligné sur sa première ligne */
	[part~="base"] {
		align-items: flex-start;
		padding-block: calc((var(--wa-form-control-height) - 1lh) / 2);
		line-height: var(--wa-line-height-normal);
	}

	/* Le contrôle se centre sur la première ligne d'un libellé qui en a plusieurs */
	[part~="control"] {
		margin-block-start: calc((1lh - var(--wa-form-control-toggle-size)) / 2);
	}

	/* Dans un groupe, l'aide et l'erreur restent plus près de leur case que de la suivante */
	[part~="hint"],
	ads-field-error:not(:empty) {
		margin-block: 0 var(--wa-space-s);
	}

	[part~="label"] {
		min-inline-size: 0;
		overflow-wrap: anywhere;
	}

	:host(:is(:state(user-invalid), [error]:not([error=""]))) [part~="base"] {
		--wa-form-control-activated-color: var(--wa-color-danger-fill-loud);
	}

	:host(:disabled) [part~="base"]:has(:disabled) {
		--checked-icon-color: var(--wa-color-surface-default);
		--wa-form-control-activated-color: var(--ads-disabled-content);
		--wa-form-control-border-color: var(--ads-disabled-content);

		color: var(--ads-disabled-content);
	}

	@media (forced-colors: active) {
		:host(:disabled) [part~="base"]:has(:disabled) {
			color: GrayText;
		}
	}
`;
