import { css } from "lit";

/** Styles d'`ads-zoomable-frame`, ajoutés à ceux de Web Awesome. */
export const zoomableFrameStyles = css`
	:host {
		display: flex;
		flex-direction: column;
		aspect-ratio: auto;
		box-sizing: border-box;
		border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		background-color: var(--wa-color-surface-default);
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
	}

	:host([hidden]) {
		display: none;
	}

	/* Focus dans la page embarquée : le navigateur ne l'y montre pas toujours */
	:host(:state(page-focused)) {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	.frame {
		position: relative;
		flex: 1 1 auto;
		min-block-size: 0;
		overflow: hidden;
		aspect-ratio: 16 / 9;
	}

	.state {
		position: absolute;
		inset: 0;
		display: flex;
		flex-wrap: wrap;
		align-content: center;
		align-items: center;
		justify-content: center;
		gap: var(--wa-space-xs);
		padding: var(--wa-space-m);
		overflow: auto;
		text-align: center;
		pointer-events: none;
	}

	/* Une page qui se dessine peu à peu ne passe pas sous le texte */
	.loading {
		background-color: var(--wa-color-surface-default);
	}

	.refused {
		background-color: var(--wa-color-danger-fill-quiet);
		color: var(--wa-color-danger-on-quiet);
	}

	#controls {
		position: static;
		flex: none;
		justify-content: flex-end;
		padding: var(--wa-space-xs);
		gap: var(--wa-space-xs);
		border-block-start: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		border-radius: 0;
		background: none;
		color: inherit;
		font-size: var(--wa-font-size-s);
	}

	#controls button {
		justify-content: center;
		inline-size: var(--wa-form-control-height);
		block-size: var(--wa-form-control-height);
		padding: 0;
		border: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-color-surface-default);
		color: var(--wa-color-text-normal);
		font: inherit;
	}

	#controls button:active {
		box-shadow: inset 0 0 0 var(--wa-border-width-m) currentColor;
	}

	@media (hover: hover) {
		#controls button:hover {
			border-color: var(--wa-color-text-normal);
		}
	}

	#controls button[aria-disabled="true"] {
		border-color: var(--ads-disabled-border);
		background-color: var(--ads-disabled-fill);
		box-shadow: none;
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	@media (forced-colors: active) {
		#controls button[aria-disabled="true"] {
			border-color: GrayText;
			color: GrayText;
		}
	}
`;
