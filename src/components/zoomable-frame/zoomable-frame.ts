import "@awesome.me/webawesome/dist/components/spinner/spinner.js";
import WaZoomableFrame from "@awesome.me/webawesome/dist/components/zoomable-frame/zoomable-frame.js";
import { html, type LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { keyed } from "lit/directives/keyed.js";

import { Announcer } from "../../announcer.js";
import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { visuallyHidden } from "../../styles/visually-hidden.js";
import { zoomableFrameStyles } from "../../zoomable-frame-styles.js";

/** Ce que le composant utilise de `wa-zoomable-frame`, en partie privé dans ses types. */
interface ZoomableFrameBehaviour extends LitElement {
	localize: AdsLocalizeController;
	customStates: { set(state: string, active: boolean): void };
	zoom: number;
	zoomIn(): void;
	zoomOut(): void;
	isZoomInDisabled(): boolean;
	isZoomOutDisabled(): boolean;
	parseZoomLevels(levels: string): number[];
}

const ZoomableFrameBase = WaZoomableFrame as unknown as new () => ZoomableFrameBehaviour;

type FrameState = "empty" | "loading" | "loaded" | "refused";

/** Une adresse `javascript:` s'exécuterait avec les droits de l'application. */
const allowedProtocols = ["http:", "https:", "blob:", "data:"];

const focusWatchInterval = 100;
const defaultReferrerPolicy = "no-referrer";
const defaultZoomLevels = "25% 50% 75% 100% 125% 150% 175% 200%";

/** Un cadre déjà chargé garde ses anciens droits : un changement de l'un de ces réglages en crée un nouveau. */
const frameSettings = ["src", "srcdoc", "sandbox", "allow", "referrerpolicy"] as const;

/**
 * Aperçu d'une page, que l'on agrandit et réduit. La page est isolée : sans `sandbox` donné, elle n'exécute aucun script, n'ouvre
 * aucune fenêtre, n'envoie aucun formulaire et ne lit rien de l'application.
 *
 * Certains sites refusent d'être affichés dans une autre page, et le navigateur ne le signale pas : ajouter à côté un lien
 * vers la page. Un PDF ne s'affiche pas dans un cadre isolé : donner un lien vers le fichier.
 *
 * Ne jamais ouvrir `allow-scripts` et `allow-same-origin` ensemble pour `srcdoc`, une adresse `blob:` ou une page du même
 * site : la page embarquée aurait tous les droits de l'application. Avec `allow-scripts`, une page connaît l'origine de
 * l'application ; avec `srcdoc`, elle lit aussi son adresse complète : n'y mettre aucun jeton.
 *
 * @element ads-zoomable-frame
 *
 * @fires {CustomEvent} ads-load - La page embarquée est chargée, même s'il s'agit d'une page d'erreur de son site.
 * @fires {CustomEvent} ads-error - L'adresse est refusée : elle n'est pas valide, ou ne commence pas par `http:`, `https:`,
 *   `blob:` ou `data:`. Rien n'est chargé.
 */
export class AdsZoomableFrame extends ZoomableFrameBase {
	static properties = {
		src: { reflect: true },
		srcdoc: { reflect: true },
		label: { reflect: true },
		sandbox: { reflect: true },
		allow: { reflect: true },
		referrerpolicy: { reflect: true },
		zoom: { type: Number, reflect: true },
		zoomLevels: { attribute: "zoom-levels", reflect: true },
		withoutControls: { type: Boolean, attribute: "without-controls", reflect: true },
		withoutInteraction: { type: Boolean, attribute: "without-interaction", reflect: true },
		loading: { reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static css = [WaZoomableFrame.css, visuallyHidden, zoomableFrameStyles];

	/** Adresse de la page à montrer. */
	declare src: string | undefined;

	/** Contenu HTML à montrer, à la place de `src`. */
	declare srcdoc: string | undefined;

	/** Nom de l'aperçu pour un lecteur d'écran. Obligatoire. */
	declare label: string;

	/** Droits ouverts à la page embarquée, séparés par des espaces, comme sur `<iframe>`. Par défaut, aucun. */
	declare sandbox: string;

	/** Fonctions du navigateur ouvertes à la page embarquée, comme sur `<iframe>`. */
	declare allow: string | undefined;

	/** Ce que le navigateur dit de l'adresse de l'application en chargeant la page. Par défaut, `no-referrer` : rien. */
	declare referrerpolicy: string;

	/** Niveau de zoom : 1 pour 100 %. */
	declare zoom: number;

	/** Niveaux proposés par les boutons, séparés par des espaces. */
	declare zoomLevels: string;

	/** Retire la barre de zoom. */
	declare withoutControls: boolean;

	/** Montre la page comme une image : ni clic, ni focus, ni défilement. */
	declare withoutInteraction: boolean;

	/** Charge la page tout de suite (`eager`) ou quand l'aperçu approche de l'écran (`lazy`). */
	declare loading: "eager" | "lazy";

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly announcer: Announcer = new Announcer(this);
	private frameState: FrameState = "empty";
	private frameKey = 0;
	private focusWatch: ReturnType<typeof setInterval> | undefined;

	constructor() {
		super();
		this.localize = new AdsLocalizeController(this);
		this.sandbox = "";
		this.referrerpolicy = defaultReferrerPolicy;
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		window.addEventListener("blur", this.handleWindowBlur);
		window.addEventListener("focus", this.handleWindowFocus);
		// Déplacé dans la page, le cadre se recharge
		if (this.frameState === "loaded") this.frameState = "loading";
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		window.removeEventListener("blur", this.handleWindowBlur);
		window.removeEventListener("focus", this.handleWindowFocus);
		this.handleWindowFocus();
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		if (!(this.zoom > 0 && Number.isFinite(this.zoom))) this.zoom = 1;
		super.willUpdate(changedProperties);
		if (!frameSettings.some((setting) => changedProperties.has(setting))) return;
		this.frameKey++;
		this.frameState = this.startingState();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		const isNewFrame = frameSettings.some((setting) => changedProperties.has(setting));
		if (isNewFrame && this.frameState === "refused") this.dispatchEvent(new CustomEvent("ads-error"));
	}

	/**
	 * Un niveau nul, négatif ou illisible ferait disparaître la page.
	 *
	 * @internal
	 */
	override parseZoomLevels(levels: string): number[] {
		const usableLevels = super.parseZoomLevels(levels).filter((level) => level > 0 && Number.isFinite(level));
		return usableLevels.length > 0 ? usableLevels : super.parseZoomLevels(defaultZoomLevels);
	}

	private startingState(): FrameState {
		if (typeof this.srcdoc === "string") return "loading";
		if (!this.src) return "empty";
		return isAllowedAddress(this.src) ? "loading" : "refused";
	}

	protected override render(): TemplateResult {
		return html`
			<div class="frame">
				${this.frameState === "loading" || this.frameState === "loaded" ? this.renderFrame() : nothing}
				${this.renderState()}
			</div>
			${this.withoutControls ? nothing : this.renderControls()}
			<div class="visually-hidden" role="status" lang=${this.localize.lang()}>${this.announcer.message}</div>
		`;
	}

	private renderFrame(): TemplateResult {
		const isPicture = this.withoutInteraction;
		return html`<div
			id="frame-container"
			role=${isPicture ? "img" : nothing}
			aria-label=${isPicture ? this.label : nothing}
		>
			${keyed(
				this.frameKey,
				html`<iframe
					id="iframe"
					sandbox=${sandboxOf(this.sandbox)}
					allow=${ifDefined(this.allow ?? undefined)}
					referrerpolicy=${this.referrerpolicy || defaultReferrerPolicy}
					title=${this.label}
					loading=${this.loading}
					?inert=${this.withoutInteraction}
					src=${ifDefined(typeof this.srcdoc === "string" ? undefined : this.src)}
					srcdoc=${ifDefined(this.srcdoc ?? undefined)}
					@load=${this.handleFrameLoad}
				></iframe>`,
			)}
		</div>`;
	}

	// La zone reste dans la page : un lecteur d'écran n'annonce que ce qui y change
	private renderState(): TemplateResult {
		const contents: Record<FrameState, TemplateResult | typeof nothing> = {
			empty: nothing,
			loaded: nothing,
			loading: html`<wa-spinner aria-hidden="true"></wa-spinner>${this.localize.term("loading")}`,
			refused: html`${this.localize.adsTerm("previewFailed")}`,
		};
		return html`<div class="state ${this.frameState}" role="status" lang=${this.localize.lang()}>
			${contents[this.frameState]}
		</div>`;
	}

	private renderControls(): TemplateResult {
		return html`<div
			id="controls"
			role="group"
			lang=${this.localize.lang()}
			aria-label=${this.localize.adsTerm("previewZoom")}
		>
			${this.renderButton(this.localize.term("zoomOut"), "minus", this.reduce, this.isZoomOutDisabled())}
			<span>${this.level}</span>
			${this.renderButton(this.localize.term("zoomIn"), "plus", this.enlarge, this.isZoomInDisabled())}
		</div>`;
	}

	// À la borne, le bouton garde le focus : il est désactivé pour l'utilisateur, pas pour le navigateur
	private renderButton(label: string, icon: string, action: () => void, isDisabled: boolean): TemplateResult {
		return html`<button
			type="button"
			aria-label=${label}
			aria-disabled=${isDisabled ? "true" : nothing}
			@click=${isDisabled ? nothing : action}
		>
			<wa-icon library="system" name=${icon} @wa-load=${stopPropagation} @wa-error=${stopPropagation}></wa-icon>
		</button>`;
	}

	private get level(): string {
		return this.localize.number(this.zoom, { style: "percent", maximumFractionDigits: 1 });
	}

	private readonly enlarge = (): void => {
		this.zoomIn();
		this.announcer.announce(this.level);
	};

	private readonly reduce = (): void => {
		this.zoomOut();
		this.announcer.announce(this.level);
	};

	// Le focus entré dans un cadre ne se voit que par celui que la fenêtre perd ; d'un cadre à l'autre, rien ne le signale
	private readonly handleWindowBlur = (): void => {
		clearInterval(this.focusWatch);
		this.focusWatch = setInterval(() => {
			this.customStates.set("page-focused", this.shadowRoot?.activeElement?.localName === "iframe");
		}, focusWatchInterval);
	};

	private readonly handleWindowFocus = (): void => {
		clearInterval(this.focusWatch);
		this.customStates.set("page-focused", false);
	};

	private readonly handleFrameLoad = (): void => {
		this.frameState = "loaded";
		this.requestUpdate();
		this.dispatchEvent(new CustomEvent("ads-load"));
	};
}

/** Attribut retiré par l'application : le cadre reste isolé, alors qu'une `<iframe>` sans `sandbox` a tous les droits. */
function sandboxOf(sandbox: string | null | undefined): string {
	return sandbox ?? "";
}

function isAllowedAddress(address: string): boolean {
	const url = URL.canParse(address, document.baseURI) ? new URL(address, document.baseURI) : undefined;
	return url !== undefined && allowedProtocols.includes(url.protocol);
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-zoomable-frame", AdsZoomableFrame);

declare global {
	interface HTMLElementTagNameMap {
		"ads-zoomable-frame": AdsZoomableFrame;
	}
}
