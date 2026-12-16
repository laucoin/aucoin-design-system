import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { announceNavigation, protectedRel } from "../../link.js";
import { followText, hasContent } from "../../slots.js";
import { tileStyles } from "./tile-styles.js";

/**
 * Entrée vers une rubrique ou une action : toute la tuile se clique, et n'est qu'un arrêt au clavier. Avec `href`, c'est un
 * lien ; sans lui, un bouton.
 *
 * Elle est lue d'un bloc : son titre, sa description, puis son badge. Elle ne contient donc ni lien ni bouton ; un bloc avec
 * ses propres actions est une `ads-card`.
 *
 * ```html
 * <ads-tile title="Devis" href="/devis">
 * 	<ads-icon slot="icon" name="file-lines"></ads-icon>
 * 	Créer et suivre vos devis
 * </ads-tile>
 * ```
 *
 * @element ads-tile
 *
 * @slot - Description, en texte seul, sans élément interactif.
 * @slot title - Titre mis en forme, à la place de l'attribut `title`.
 * @slot icon - Icône décorative.
 * @slot badge - Compteur ou état court.
 *
 * @fires click - La tuile est activée, à la souris ou au clavier.
 * @fires {{ href: string }} ads-navigate - Le lien va être suivi dans la page. Annulable : l'application route alors elle-même.
 */
export class AdsTile extends LitElement {
	static override properties = {
		title: { reflect: true },
		href: { reflect: true },
		target: { reflect: true },
		rel: { reflect: true },
		disabled: { type: Boolean, reflect: true },
	};

	/** @internal */
	static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

	/** @internal */
	static override styles = tileStyles;

	/** Titre de la tuile. */
	declare title: string;

	/**
	 * Adresse de la rubrique. Sans elle, la tuile est un bouton.
	 * Vérifier celle qui vient d'un utilisateur : comme sur un `<a>`, `javascript:` s'exécute.
	 */
	declare href: string | null;

	/** Où ouvrir le lien : `_blank` pour un nouvel onglet, alors protégé par `rel`. */
	declare target: string | null;

	/** Relation avec la page liée, comme sur un `<a>`. */
	declare rel: string | null;

	/** Tuile désactivée : visible et atteinte au clavier, mais sans effet. */
	declare disabled: boolean;

	constructor() {
		super();
		this.title = "";
		this.href = null;
		this.target = null;
		this.rel = null;
		this.disabled = false;
		followText(this);
	}

	/** Active la tuile, comme un clic de l'utilisateur. */
	override click(): void {
		this.shadowRoot?.querySelector<HTMLElement>(".tile")?.click();
	}

	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		super.firstUpdated(changedProperties);
		if (!this.title && !hasContent(this, "title")) console.warn("ads-tile : le titre est absent.", this);
	}

	override render() {
		return (this.href ?? null) === null ? this.renderButton() : this.renderLink();
	}

	// title="" : sans lui, le navigateur montrerait le titre en infobulle au survol
	private renderLink(): TemplateResult {
		return html`<a
			class="tile"
			title=""
			href=${this.disabled ? nothing : (this.href ?? nothing)}
			target=${this.target ?? nothing}
			rel=${protectedRel(this.rel ?? "", this.target ?? "") || nothing}
			role=${this.disabled ? "link" : nothing}
			tabindex=${this.disabled ? "0" : nothing}
			aria-disabled=${this.disabled ? "true" : nothing}
			@click=${this.handleClick}
			>${this.renderContent()}</a
		>`;
	}

	private renderButton(): TemplateResult {
		return html`<button
			class="tile"
			type="button"
			title=""
			aria-disabled=${this.disabled ? "true" : nothing}
			@click=${this.handleClick}
		>
			${this.renderContent()}
		</button>`;
	}

	private renderContent(): TemplateResult {
		const hasTitleSlot = hasContent(this, "title");
		return html`<span class="icon" aria-hidden="true" ?hidden=${!hasContent(this, "icon")}
				>${this.renderSlot("icon")}</span
			>
			<span class="texts">
				<span class="title">${hasTitleSlot ? nothing : this.title}${this.renderSlot("title")}</span>
				<span class="description" ?hidden=${!hasContent(this, "")}
					><slot @slotchange=${this.handleSlotChange}></slot
				></span>
			</span>
			<span class="badge" ?hidden=${!hasContent(this, "badge")}>${this.renderSlot("badge")}</span>`;
	}

	private renderSlot(name: string): TemplateResult {
		return html`<slot name=${name} @slotchange=${this.handleSlotChange}></slot>`;
	}

	private readonly handleSlotChange = (): void => {
		this.requestUpdate();
	};

	private readonly handleClick = (event: MouseEvent): void => {
		if (this.disabled) {
			event.preventDefault();
			event.stopImmediatePropagation();
			return;
		}
		announceNavigation(this, event);
	};
}

customElements.define("ads-tile", AdsTile);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tile": AdsTile;
	}
}
