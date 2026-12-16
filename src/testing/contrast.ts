export const modes = ["light", "dark"] as const;

/** Met la page en clair ou en sombre, comme une application. */
export function setMode(mode: (typeof modes)[number] | undefined): void {
	if (mode) document.documentElement.dataset.theme = mode;
	else delete document.documentElement.dataset.theme;
}

type Pixel = [red: number, green: number, blue: number, opacity: number];

const canvas = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });

/** Le canevas comprend toute couleur CSS, `color-mix` compris. */
function toPixel(colour: string): Pixel {
	if (!canvas) throw new Error("Canevas indisponible");
	canvas.clearRect(0, 0, 1, 1);
	canvas.fillStyle = colour;
	canvas.fillRect(0, 0, 1, 1);
	return [...canvas.getImageData(0, 0, 1, 1).data] as Pixel;
}

function luminance([red, green, blue]: Pixel): number {
	const [r = 0, g = 0, b = 0] = [red, green, blue].map((channel) => {
		const share = channel / 255;
		return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function shownParent(element: Element): Element | null {
	const root = element.getRootNode();
	return element.assignedSlot ?? element.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
}

/** Premier fond opaque derrière un élément, sinon celui de la page. */
export function backgroundBehind(element: Element | null): Pixel {
	if (!element) {
		return toPixel(getComputedStyle(document.documentElement).getPropertyValue("--wa-color-surface-default"));
	}
	const background = toPixel(getComputedStyle(element).backgroundColor);
	return background[3] === 255 ? background : backgroundBehind(shownParent(element));
}

/** Contraste WCAG entre le texte d'un élément et le premier fond opaque derrière lui. */
export function textContrast(element: Element): number {
	const text = luminance(toPixel(getComputedStyle(element).color));
	const background = luminance(backgroundBehind(element));
	return (Math.max(text, background) + 0.05) / (Math.min(text, background) + 0.05);
}
