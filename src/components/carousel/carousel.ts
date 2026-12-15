import WaCarousel from "@awesome.me/webawesome/dist/components/carousel/carousel.js";
import { html, type LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";

import { Announcer } from "../../announcer.js";
import { carouselStyles } from "../../carousel-styles.js";
import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { Rotation } from "../../rotation.js";
import { visuallyHidden } from "../../styles/visually-hidden.js";
import { AdsCarouselItem } from "../carousel-item/carousel-item.js";

/** Ce que le composant utilise de `wa-carousel`, en partie privé dans ses types. */
interface CarouselBehaviour extends LitElement {
	localize: AdsLocalizeController;
	activeSlide: number;
	scrolling: boolean;
	pendingSlideChange: boolean;
	mutationObserver: MutationObserver | undefined;
	getSlides(options?: { excludeClones: boolean }): HTMLElement[];
	getPageCount(): number;
	canScrollNext(): boolean;
	canScrollPrev(): boolean;
	previous(): void;
	next(): void;
	goToSlide(index: number, behavior?: ScrollBehavior): void;
	initializeSlides(): void;
	isCarouselItem(node: Node): boolean;
	handleAutoplayChange(): void;
	createClones(): void;
	synchronizeSlides(): void;
	handleKeyDown(event: KeyboardEvent): void;
	handleScroll(): void;
	handleScrollEnd(): void;
}

const CarouselBase = WaCarousel as unknown as new () => CarouselBehaviour;

/** Plus longue attente d'une minuterie ; au-delà, le navigateur la ramène à zéro et les vues clignoteraient. */
const longestInterval = 2 ** 31 - 1;
const defaultAutoplayInterval = 5000;
const scrollKeys = ["ArrowLeft", "ArrowRight", "Home", "End"];

/**
 * Série de vues, images ou cartes, montrées une par une ou côte à côte. Elles se font glisser au doigt, et défilent avec les
 * flèches du clavier.
 *
 * Donner `navigation` ou `pagination` : sans l'un d'eux, rien ne montre à la souris qu'il y a d'autres vues.
 *
 * Avec `autoplay`, un bouton « Pause » apparaît. Le défilement s'arrête aussi le temps du survol, et dès qu'un élément prend le
 * focus, jusqu'à ce que l'utilisateur le relance. Il ne démarre pas seul chez un utilisateur qui réduit les animations.
 *
 * Avec `loop`, les premières et les dernières vues sont copiées dans la page, une fois pour toutes : ne pas y mettre d'`id`,
 * d'écouteur posé directement sur leurs éléments, de contenu qui change, ni d'`ads-zoomable-frame`.
 *
 * Une image porte son texte alternatif (`alt`), affiché si elle ne se charge pas.
 *
 * @element ads-carousel
 *
 * @slot - Vues : des `ads-carousel-item`.
 *
 * @cssprop [--ads-carousel-aspect-ratio=16 / 9] - Proportions minimales d'une vue, largeur sur hauteur.
 *
 * @fires {{ index: number }} ads-slide-change - Une autre vue s'affiche ; `index` part de 0.
 */
export class AdsCarousel extends CarouselBase {
	static properties = {
		label: { reflect: true },
		navigation: { type: Boolean, reflect: true },
		pagination: { type: Boolean, reflect: true },
		loop: { type: Boolean, reflect: true },
		autoplay: { type: Boolean, reflect: true },
		autoplayInterval: { type: Number, attribute: "autoplay-interval", reflect: true },
		slidesPerPage: { type: Number, attribute: "slides-per-page", reflect: true },
		lang: { reflect: true },
		// Inutilisés par Web Awesome, qui les écrirait quand même dans la page
		slides: { attribute: false },
		currentSlide: { attribute: false },
	};

	/** @internal */
	static css = [WaCarousel.css, visuallyHidden, carouselStyles];

	/** Nom de la série pour un lecteur d'écran. Par défaut, « Carrousel ». */
	declare label: string;

	/** Ajoute les boutons « Vue précédente » et « Vue suivante ». */
	declare navigation: boolean;

	/** Ajoute un point par vue, pour y aller directement. */
	declare pagination: boolean;

	/** Revient à la première vue après la dernière, et inversement. */
	declare loop: boolean;

	/** Change de vue tout seul, avec un bouton « Pause ». */
	declare autoplay: boolean;

	/** Temps d'affichage de chaque vue avec `autoplay`, en millisecondes. Par défaut, 5000. */
	declare autoplayInterval: number;

	/** Nombre de vues affichées côte à côte. Par défaut, 1. */
	declare slidesPerPage: number;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly announcer: Announcer = new Announcer(this);
	private readonly rotation: Rotation = new Rotation(this, () => {
		this.isAutomaticChange = true;
		if (this.canScrollNext()) this.next();
		else this.goToSlide(0);
	});
	private sizeObserver: ResizeObserver | undefined;
	private isMisplaced = false;
	private isAutomaticChange = false;

	constructor() {
		super();
		this.localize = new AdsLocalizeController(this);
		this.label = "";
		this.autoplayInterval = defaultAutoplayInterval;
		this.addEventListener("wa-slide-change", this.handleSlideChanged);
		this.addEventListener("pointerenter", this.handlePointerEnter);
		this.addEventListener("pointerleave", this.handlePointerLeave);
		rememberDefaults(this);
	}

	private get hasSeveralPages(): boolean {
		return this.hasUpdated && this.getPageCount() > 1;
	}

	private get isOnePage(): boolean {
		return this.getSlides().length <= this.slidesPerPage;
	}

	// Cachée ou déplacée dans la page, la zone revient à son début : la vue courante est replacée à son retour
	override connectedCallback(): void {
		super.connectedCallback();
		this.isMisplaced = this.hasUpdated;
		this.mutationObserver?.observe(this, { childList: true, subtree: true });
		this.sizeObserver = new ResizeObserver(() => {
			if (this.offsetWidth === 0) this.isMisplaced = true;
			else if (this.isMisplaced) {
				this.isMisplaced = false;
				this.initializeSlides();
			}
		});
		this.sizeObserver.observe(this);
		this.requestUpdate();
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.sizeObserver?.disconnect();
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		this.slidesPerPage = Math.max(Math.floor(this.slidesPerPage) || 1, 1);
		super.willUpdate(changedProperties);
	}

	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		super.firstUpdated(changedProperties);
		// Le nombre de vues n'est connu qu'après le premier affichage
		this.requestUpdate();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.nameSlides();
		this.rotation.run(this.autoplay && this.hasSeveralPages ? this.rotationDelay : undefined);
	}

	/** @internal */
	override isCarouselItem(node: Node): boolean {
		return node instanceof AdsCarouselItem;
	}

	/** @internal */
	override initializeSlides(): void {
		super.initializeSlides();
		this.nameSlides();
	}

	/**
	 * Remplace la minuterie de Web Awesome, qui n'a pas de pause et ignore le réglage des animations.
	 *
	 * @internal
	 */
	override handleAutoplayChange(): void {
		this.rotation.isPaused = matchMedia("(prefers-reduced-motion: reduce)").matches;
	}

	/**
	 * Toutes les vues tiennent côte à côte : Web Awesome donnerait un nombre de pages et une vue courante négatifs.
	 *
	 * @internal
	 */
	override getPageCount(): number {
		return this.isOnePage ? 1 : super.getPageCount();
	}

	/** @internal */
	override createClones(): void {
		if (!this.isOnePage) super.createClones();
	}

	/** @internal */
	override goToSlide(index: number, behavior?: ScrollBehavior): void {
		if (this.isOnePage) this.activeSlide = 0;
		else super.goToSlide(index, behavior);
	}

	/** @internal */
	override synchronizeSlides(): void {
		if (!this.isOnePage) {
			// La zone ne rejoint la vue demandée qu'à la prochaine image : lue avant, une autre vue semblerait choisie
			if (this.pendingSlideChange && !this.scrolling)
				requestAnimationFrame(() => {
					super.synchronizeSlides();
				});
			else super.synchronizeSlides();
			return;
		}
		for (const slide of this.getSlides()) {
			slide.inert = false;
			slide.ariaHidden = "false";
			slide.classList.add("--in-view");
		}
	}

	private get rotationDelay(): number {
		return this.autoplayInterval > 0 && this.autoplayInterval <= longestInterval
			? this.autoplayInterval
			: defaultAutoplayInterval;
	}

	// Avec loop, la copie d'une vue porte le nom de son original
	private nameSlides(): void {
		this.setAttribute("aria-label", this.label || this.localize.term("carousel"));
		this.setAttribute("aria-roledescription", this.localize.term("carousel").toLowerCase());
		const count = this.getSlides().length;
		let position = 0;
		for (const slide of this.getSlides({ excludeClones: false })) {
			const index = Number(slide.dataset.clone ?? position++);
			slide.setAttribute("aria-label", this.localize.term("compactPageXOfY", index + 1, count));
			slide.setAttribute("aria-roledescription", this.localize.adsTerm("slide"));
		}
	}

	protected override render(): TemplateResult {
		const name = this.label || this.localize.term("carousel");
		return html`<div class="carousel" @focusin=${this.handleFocusIn}>
			<div
				id="slides"
				class="slides slides-horizontal"
				style=${styleMap({ "--slides-per-page": this.slidesPerPage })}
				role="group"
				aria-label=${name}
				tabindex=${this.hasSeveralPages ? "0" : nothing}
				@keydown=${this.handleSlidesKeyDown}
				@scroll=${this.handleSlidesScroll}
				@scrollend=${this.handleSlidesScrollEnd}
			>
				<slot @slotchange=${this.handleSlidesChange}></slot>
			</div>
			${this.hasSeveralPages ? this.renderControls() : nothing}
			<div class="visually-hidden" role="status" lang=${this.localize.lang()}>${this.announcer.message}</div>
		</div>`;
	}

	private renderControls(): TemplateResult | typeof nothing {
		if (!this.autoplay && !this.navigation && !this.pagination) return nothing;
		const isRightToLeft = this.localize.dir() === "rtl";
		const [back, forward] = isRightToLeft ? ["chevron-right", "chevron-left"] : ["chevron-left", "chevron-right"];
		return html`<div class="controls" lang=${this.localize.lang()}>
			${
				this.autoplay
					? this.renderControl(
							this.localize.term(this.rotation.isPaused ? "play" : "pause"),
							this.rotation.isPaused ? "play" : "pause",
							this.toggleAutoplay,
						)
					: nothing
			}
			${
				this.navigation
					? this.renderControl(this.localize.term("previousSlide"), back, this.showPrevious, !this.canScrollPrev())
					: nothing
			}
			${this.pagination ? this.renderDots() : nothing}
			${
				this.navigation
					? this.renderControl(this.localize.term("nextSlide"), forward, this.showNext, !this.canScrollNext())
					: nothing
			}
		</div>`;
	}

	private renderControl(label: string, icon: string, action: () => void, isDisabled = false): TemplateResult {
		return html`<button
			class="control ${action === this.toggleAutoplay ? "rotation" : ""}"
			type="button"
			aria-label=${label}
			aria-controls="slides"
			aria-disabled=${isDisabled ? "true" : nothing}
			@click=${isDisabled ? nothing : action}
		>
			<wa-icon library="system" name=${icon} @wa-load=${stopPropagation} @wa-error=${stopPropagation}></wa-icon>
		</button>`;
	}

	private renderDots(): TemplateResult {
		const count = this.getPageCount();
		return html`<div class="dots" role="group" aria-label=${this.localize.adsTerm("chooseSlide")}>
			${Array.from(
				{ length: count },
				(_, index) =>
					html`<button
						class="dot"
						type="button"
						aria-label=${this.localize.term("goToSlide", index + 1, count)}
						aria-current=${index === this.activeSlide ? "true" : nothing}
						@click=${() => {
							this.goToSlide(index);
						}}
					></button>`,
			)}
		</div>`;
	}

	private readonly showPrevious = (): void => {
		this.previous();
	};

	private readonly showNext = (): void => {
		this.next();
	};

	private readonly toggleAutoplay = (): void => {
		if (this.rotation.isPaused) this.rotation.resume();
		else this.rotation.pause();
	};

	private readonly handleSlidesChange = (): void => {
		this.requestUpdate();
	};

	private readonly handleSlidesScroll = (): void => {
		this.handleScroll();
	};

	private readonly handleSlidesScrollEnd = (): void => {
		this.handleScrollEnd();
	};

	// Les touches d'un champ ou d'un menu placé dans une vue lui restent
	private readonly handleSlidesKeyDown = (event: KeyboardEvent): void => {
		if (event.target === event.currentTarget && scrollKeys.includes(event.key)) this.handleKeyDown(event);
	};

	// Un doigt ne survole pas : il ne laisserait jamais le défilement repartir
	private readonly handlePointerEnter = ({ pointerType }: PointerEvent): void => {
		this.rotation.hold(pointerType !== "touch");
	};

	private readonly handlePointerLeave = (): void => {
		this.rotation.hold(false);
	};

	// Arrêté par le focus, le défilement attend que l'utilisateur le relance (modèle « carousel » d'ARIA)
	private readonly handleFocusIn = ({ target }: Event): void => {
		if (this.autoplay && !(target as Element).matches(".rotation")) this.rotation.pause();
	};

	private readonly handleSlideChanged = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		const { index } = (event as CustomEvent<{ index: number }>).detail;
		if (!this.isAutomaticChange) {
			this.announcer.announce(this.localize.term("compactPageXOfY", index + 1, this.getSlides().length));
			this.rotation.restart();
		}
		this.isAutomaticChange = false;
		this.dispatchEvent(new CustomEvent("ads-slide-change", { detail: { index } }));
	};
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-carousel", AdsCarousel);

declare global {
	interface HTMLElementTagNameMap {
		"ads-carousel": AdsCarousel;
	}
}
