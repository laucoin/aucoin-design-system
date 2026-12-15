import { css } from "lit";

/** Texte caché à l'écran, lu par un lecteur d'écran : classe `visually-hidden`. */
export const visuallyHidden = css`
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
`;
