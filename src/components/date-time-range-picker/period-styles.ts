import { css } from "lit";

/** Styles propres à la période, après ceux des champs de date. */
export const periodStyles = css`
	.period {
		display: flex;
		flex-wrap: wrap;
		gap: var(--wa-space-s);
		inline-size: 100%;
	}

	.bound {
		flex: 1 1 18em;
		min-inline-size: 0;
	}

	.entry-label {
		display: block;
		margin-block-end: var(--wa-space-2xs);
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
		overflow-wrap: anywhere;
	}

	.instruction {
		margin: var(--wa-space-xs) 0 0;
		color: var(--wa-color-text-quiet);
		text-align: center;
	}
`;
