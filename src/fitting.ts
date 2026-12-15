/**
 * Nombre d'éléments, depuis le premier, qui tiennent côte à côte dans la barre. S'ils ne tiennent pas tous, le bouton qui
 * montre les autres prend sa part de la largeur.
 */
export function countFitting(items: Element[], bar: Element, moreButton: HTMLElement): number {
	const widths = items.map((item) => item.getBoundingClientRect().width);
	const gap = Number.parseFloat(getComputedStyle(bar).columnGap);
	const count = countWithin(widths, gap, bar.clientWidth);
	return count === items.length ? count : countWithin(widths, gap, bar.clientWidth - moreButton.offsetWidth - gap);
}

function countWithin(widths: number[], gap: number, available: number): number {
	let used = -gap;
	const overflowing = widths.findIndex((width) => {
		used += width + gap;
		return used > available;
	});
	return overflowing === -1 ? widths.length : overflowing;
}
