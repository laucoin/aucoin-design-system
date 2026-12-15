const newTabProtection = ["noopener", "noreferrer"];
const targetsInSameTab = ["", "_self", "_parent", "_top"];
const targetsInSamePage = ["", "_self"];

/** Ajoute à un lien vers un autre onglet ce qui empêche la page ouverte d'agir sur l'application. */
export function protectedRel(rel: string | undefined, target: string | undefined): string {
	if (targetsInSameTab.includes((target ?? "").toLowerCase())) return rel ?? "";
	return [...new Set([...(rel ?? "").split(/\s+/).filter(Boolean), ...newTabProtection])].join(" ");
}

function isFollowedInPage(event: MouseEvent, link: HTMLAnchorElement): boolean {
	const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
	return !event.defaultPrevented && !isModified && targetsInSamePage.includes(link.target.toLowerCase());
}

/**
 * Émet `ads-navigate` avant que le navigateur suive un lien (ADR-009). Annulé, le lien n'est pas suivi.
 *
 * @param host - Composant qui contient le lien.
 * @param event - Clic sur ce lien.
 */
export function announceNavigation(host: HTMLElement, event: MouseEvent): void {
	const link = event.currentTarget as HTMLAnchorElement;
	const href = link.getAttribute("href");
	if (href === null || !isFollowedInPage(event, link)) return;
	const navigate = new CustomEvent("ads-navigate", { detail: { href }, bubbles: true, cancelable: true });
	if (!host.dispatchEvent(navigate)) event.preventDefault();
}
