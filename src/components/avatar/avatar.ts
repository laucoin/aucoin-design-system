import WaAvatar from "@awesome.me/webawesome/dist/components/avatar/avatar.js";
import { css, html, type LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { rememberDefaults } from "../../default-options.js";
import "../icon/icon.js";

/** Forme : ronde ou carrée aux coins arrondis. */
export type AdsAvatarShape = "circle" | "rounded";

/** Taille : 28, 36 ou 56 pixels. */
export type AdsAvatarSize = "small" | "medium" | "large";

type ImageState = "loading" | "loaded" | "failed";

const AvatarBase = WaAvatar as unknown as new () => LitElement;

/**
 * Photo, initiales ou icône d'une personne. Les initiales, ou l'icône, tiennent la place de la photo tant qu'elle charge et
 * si elle échoue.
 *
 * À côté du nom écrit, ne pas donner de `label` : le nom ne serait pas lu deux fois. L'avatar ne se clique pas : pour
 * ouvrir un profil, le placer dans un bouton ou un lien.
 *
 * @element ads-avatar
 *
 * @slot icon - Icône, quand il n'y a ni photo ni initiales. Par défaut, une personne.
 *
 * @fires {undefined} ads-error - L'image ne se charge pas.
 */
export class AdsAvatar extends AvatarBase {
	static properties = {
		image: { reflect: true },
		initials: { reflect: true },
		label: { reflect: true },
		shape: { reflect: true },
		size: { reflect: true },
		loading: { reflect: true },
		/** @internal */
		imageState: { state: true },
	};

	/** @internal */
	static css = [
		WaAvatar.css,
		css`
			:host {
				--size: var(--ads-avatar-size-medium);

				flex: none;
				background: var(--wa-color-brand-fill-quiet);
				color: var(--wa-color-brand-on-quiet);
				font-size: var(--wa-font-size-xs);
				font-weight: var(--wa-font-weight-bold);
			}

			:host([size="small"]) {
				--size: var(--ads-avatar-size-small);
			}

			:host([size="large"]) {
				--size: var(--ads-avatar-size-large);

				font-size: var(--wa-font-size-xl);
			}

			:host([size="large"]) ads-icon,
			:host([size="large"]) ::slotted([slot="icon"]) {
				font-size: var(--ads-avatar-icon-size-large);
			}

			.avatar {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 100%;
				border-radius: inherit;
				overflow: hidden;
			}

			/* Sans fond en contraste forcé, une bordure garde la forme visible */
			@media (forced-colors: active) {
				:host {
					border: var(--wa-border-width-s) solid CanvasText;
				}
			}
		`,
	];

	/** Adresse de la photo, recadrée sans être déformée. */
	declare image: string;

	/** Initiales, deux lettres au plus. */
	declare initials: string;

	/** Nom de la personne, lu par un lecteur d'écran. Vide, l'avatar est décoratif et ignoré. */
	declare label: string;

	/** Forme : ronde (`circle`) ou carrée aux coins arrondis (`rounded`). */
	declare shape: AdsAvatarShape;

	/** Taille : 28 (`small`), 36 (`medium`) ou 56 pixels (`large`). */
	declare size: AdsAvatarSize;

	/** Photo chargée tout de suite (`eager`) ou quand elle approche de l'écran (`lazy`). */
	declare loading: "eager" | "lazy";

	/** @internal */
	declare imageState: ImageState;

	constructor() {
		super();
		this.size = "medium";
		this.imageState = "loading";
		rememberDefaults(this);
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		super.willUpdate(changedProperties);
		if (changedProperties.has("image")) this.imageState = "loading";
	}

	override render() {
		const label = this.label.trim();
		return html`<div
			class="avatar"
			role=${label ? "img" : nothing}
			aria-label=${label || nothing}
			aria-hidden=${label ? nothing : "true"}
		>
			${this.image && this.imageState === "loaded" ? nothing : this.renderFallback()}
			${
				this.image && this.imageState !== "failed"
					? html`<img
							class="image"
							alt=""
							loading=${this.loading === "lazy" ? "lazy" : "eager"}
							src=${this.image}
							@load=${this.handleLoad}
							@error=${this.handleFailure}
						/>`
					: nothing
			}
		</div>`;
	}

	private renderFallback(): TemplateResult {
		if (this.initials) return html`<span class="initials">${this.initials}</span>`;
		return html`<slot name="icon"><ads-icon name="user"></ads-icon></slot>`;
	}

	private readonly handleLoad = (): void => {
		this.imageState = "loaded";
	};

	private readonly handleFailure = (): void => {
		this.imageState = "failed";
		this.dispatchEvent(new CustomEvent("ads-error"));
	};
}

customElements.define("ads-avatar", AdsAvatar);

declare global {
	interface HTMLElementTagNameMap {
		"ads-avatar": AdsAvatar;
	}
}
