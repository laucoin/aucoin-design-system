import { css } from "lit";

/**
 * Styles du calendrier. Chaque état d'un jour a un signe en plus de sa couleur : gras, cadre, traits ou texte barré.
 */
export const calendarStyles = css`
	:host {
		display: inline-block;
		box-sizing: border-box;
		max-inline-size: 100%;
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-condensed);
	}

	:host([hidden]) {
		display: none;
	}

	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--wa-space-xs);
	}

	.title {
		font-weight: var(--wa-font-weight-bold);
		text-align: center;
	}

	.title::first-letter {
		text-transform: uppercase;
	}

	ads-icon-button:dir(rtl) {
		scale: -1 1;
	}

	.row {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, var(--wa-form-control-height)));
		margin-block-start: var(--wa-space-2xs);
	}

	.weekday {
		overflow: hidden;
		padding-block: var(--wa-space-2xs);
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-xs);
		text-align: center;
	}

	.day {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		min-block-size: var(--wa-form-control-height);
		border: var(--wa-border-width-s) solid transparent;
		border-radius: var(--wa-border-radius-s);
		cursor: pointer;
		user-select: none;
	}

	.outside {
		color: var(--wa-color-text-quiet);
	}

	@media (hover: hover) {
		.day:not([aria-disabled]):hover {
			background-color: var(--wa-color-brand-fill-quiet);
			color: var(--wa-color-brand-on-quiet);
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.in-range {
		border-color: var(--wa-color-brand-border-loud) transparent;
		border-radius: 0;
		background-color: var(--wa-color-brand-fill-quiet);
		color: var(--wa-color-brand-on-quiet);
	}

	.day[aria-current] {
		border-color: currentColor;
		font-weight: var(--wa-font-weight-bold);
	}

	.day.chosen,
	.day.chosen:hover {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
		font-weight: var(--wa-font-weight-bold);
	}

	.day.chosen[aria-current] {
		border-color: var(--wa-color-brand-fill-loud);
		box-shadow: inset 0 0 0 var(--wa-border-width-m) var(--wa-color-brand-on-loud);
	}

	.range-start {
		border-start-end-radius: 0;
		border-end-end-radius: 0;
	}

	.range-end {
		border-start-start-radius: 0;
		border-end-start-radius: 0;
	}

	.day[aria-disabled] {
		color: var(--ads-disabled-content);
		text-decoration: line-through;
		cursor: not-allowed;
	}

	.day.chosen[aria-disabled] {
		background-color: var(--ads-disabled-content);
		color: var(--wa-color-surface-default);
	}

	.day:focus-visible {
		z-index: 1;
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	@media (forced-colors: active) {
		/* Un contour transparent y devient visible */
		.day {
			border-color: Canvas;
		}

		.in-range {
			border-color: Highlight Canvas;
		}

		.day[aria-current] {
			border-color: CanvasText;
		}

		.day.chosen,
		.day.chosen:hover {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		.day[aria-disabled] {
			color: GrayText;
		}

		.day.chosen[aria-disabled] {
			background-color: GrayText;
			color: Canvas;
		}

		.day:focus-visible {
			outline-color: Highlight;
		}
	}
`;
