import { html, LitElement, nothing, type TemplateResult } from "lit";

import { announceNavigation, protectedRel } from "../../link.js";
import { followText, hasContent } from "../../slots.js";
import { listItemStyles } from "./list-item-styles.js";

/** Taille d'un élément de liste. */
export type AdsListItemSize = "small" | "medium";

/**
 * Élément d'une `ads-list`. Avec `href`, toute la ligne ouvre sa page, sauf ses actions, qui gardent leur propre effet.
 *
 * Un lecteur d'écran lit le titre comme un lien, puis la description et l'état. Les boutons et les liens se placent dans
 * `actions`, jamais dans les autres slots : le lien de la ligne les couvrirait.
 *
 * ```html
 * <ads-list-item href="/chantiers/3">
 * 	Rue des Lilas
 * 	<span slot="description">Rénovation, 3 ouvriers</span>
 * 	<ads-badge slot="end" variant="success">En cours</ads-badge>
 * 	<ads-icon-button slot="actions" icon="pen" label="Modifier Rue des Lilas"></ads-icon-button>
 * </ads-list-item>
 * ```
 *
 * @element ads-list-item
 *
 * @slot - Titre.
 * @slot description - Détails sous le titre.
 * @slot start - Icône ou avatar avant le titre.
 * @slot end - État, en texte ou en badge.
 * @slot actions - Boutons et menus de l'élément.
 *
 * @fires {{ href: string }} ads-navigate - Le lien va être suivi dans la page. Annulable : l'application route alors elle-même.
 */
export class AdsListItem extends LitElement {
	static override properties = {
		href: { reflect: true },
		target: { reflect: true },
		rel: { reflect: true },
		disabled: { type: Boolean, reflect: true },
		size: { reflect: true },
	};

	/** @internal */
	static override styles = listItemStyles;

	/**
	 * Adresse de l'élément. Sans elle, la ligne ne se clique pas.
	 * Vérifier celle qui vient d'un utilisateur : comme sur un `<a>`, `javascript:` s'exécute.
	 */
	declare href: string | null;

	/** Où ouvrir le lien : `_blank` pour un nouvel onglet, alors protégé par `rel`. */
	declare target: string | null;

	/** Relation avec la page liée, comme sur un `<a>`. */
	declare rel: string | null;

	/**
	 * Lien indisponible : il reste atteint au clavier, mais sans effet. Les actions gardent leur propre état. Sans `href`,
	 * l'élément n'a rien à désactiver.
	 */
	declare disabled: boolean;

	/** Taille du texte et des marges. */
	declare size: AdsListItemSize;

	constructor() {
		super();
		this.href = null;
		this.target = null;
		this.rel = null;
		this.disabled = false;
		this.size = "medium";
		followText(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.role = "listitem";
	}

	/** Place le focus sur le lien de l'élément. */
	override focus(options?: FocusOptions): void {
		this.shadowRoot?.querySelector("a")?.focus(options);
	}

	/** Ouvre la page de l'élément, comme un clic de l'utilisateur. */
	override click(): void {
		this.shadowRoot?.querySelector("a")?.click();
	}

	override render() {
		return html`<div class="item">
			<div class="main">
				${this.renderBlock("start")}
				<div class="texts">
					<div class="title">${this.renderTitle()}</div>
					${this.renderBlock("description")}
				</div>
			</div>
			${this.renderBlock("end")} ${this.renderBlock("actions")}
		</div>`;
	}

	private renderTitle(): TemplateResult {
		if ((this.href ?? null) === null) return html`<slot></slot>`;
		return html`<a
			href=${this.disabled ? nothing : (this.href ?? nothing)}
			target=${this.target ?? nothing}
			rel=${protectedRel(this.rel ?? "", this.target ?? "") || nothing}
			role=${this.disabled ? "link" : nothing}
			tabindex=${this.disabled ? "0" : nothing}
			aria-disabled=${this.disabled ? "true" : nothing}
			aria-describedby="description end"
			@click=${this.handleClick}
			><slot></slot
		></a>`;
	}

	private renderBlock(name: "start" | "description" | "end" | "actions"): TemplateResult {
		return html`<div id=${name} class=${name} ?hidden=${!hasContent(this, name)}>
			<slot name=${name} @slotchange=${this.handleSlotChange}></slot>
		</div>`;
	}

	private readonly handleSlotChange = (): void => {
		this.requestUpdate();
	};

	private readonly handleClick = (event: MouseEvent): void => {
		announceNavigation(this, event);
	};
}

customElements.define("ads-list-item", AdsListItem);

declare global {
	interface HTMLElementTagNameMap {
		"ads-list-item": AdsListItem;
	}
}
