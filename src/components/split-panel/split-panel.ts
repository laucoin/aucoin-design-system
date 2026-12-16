import "@awesome.me/webawesome/dist/components/icon/icon.js";
import WaSplitPanel from "@awesome.me/webawesome/dist/components/split-panel/split-panel.js";
import { html, type LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { PointerDrag } from "../../pointer-drag.js";
import { splitPanelStyles } from "../../split-panel-styles.js";

/** Ce que le composant utilise de `wa-split-panel`, en partie privé dans ses types. */
interface SplitPanelBehaviour extends LitElement {
	localize: AdsLocalizeController;
	customStates: { set(state: string, isActive: boolean): void };
	position: number;
	orientation: "horizontal" | "vertical";
	primary: "start" | "end" | undefined;
	disabled: boolean;
	size: number;
	cachedPositionInPixels: number;
	detectSize(): void;
	percentageToPixels(percentage: number): number;
	updateStyles(): void;
	handlePositionChange(): void;
	handleResize(entries: ResizeObserverEntry[]): void;
}

const SplitPanelBase = WaSplitPanel as unknown as new () => SplitPanelBehaviour;

const keyStep = 1;
const largeKeyStep = 10;

/** Distance, en pixels, à laquelle une place de `snap` attire le séparateur. */
const snapDistance = 12;

/** Écart de mesure sans effet visible, en pourcentage. */
const measureTolerance = 0.1;

/**
 * Deux panneaux, côte à côte ou l'un sur l'autre, dont l'utilisateur répartit l'espace avec un séparateur : à la souris, au
 * doigt ou au clavier (flèches, Maj + flèches pour aller plus vite, Début et Fin pour la plus petite
 * et la plus grande taille du panneau qui porte `position`).
 *
 * Ajouter un bouton qui change `position`, pour qui ne peut ni glisser ni utiliser un clavier (WCAG 2.5.7).
 *
 * Sur un petit écran, passer `orientation` à `vertical` : `matchMedia("(width < 48rem)")` et son événement `change` disent quand.
 * Avec `vertical`, donner une hauteur au composant.
 *
 * @element ads-split-panel
 *
 * @slot start - Premier panneau.
 * @slot end - Second panneau.
 *
 * @cssprop [--ads-split-panel-min=0%] - Plus petite taille du panneau `primary`, ou du premier sans `primary`. Zéro
 *   porte une unité : `0px`.
 * @cssprop [--ads-split-panel-max=100%] - Plus grande taille de ce même panneau.
 *
 * @fires {{ position: number }} ads-reposition - L'utilisateur déplace le séparateur ; émis à chaque pas.
 */
export class AdsSplitPanel extends SplitPanelBase {
	static properties = {
		position: { type: Number, reflect: true },
		orientation: { reflect: true },
		primary: { reflect: true },
		snap: { reflect: true },
		disabled: { type: Boolean, reflect: true },
		label: { reflect: true },
		lang: { reflect: true },
		/** @internal Doublon de position, en pixels, que Web Awesome écrirait dans la page. */
		positionInPixels: { attribute: false },
	};

	/** @internal */
	static css = [WaSplitPanel.css, splitPanelStyles];

	/** Part du panneau `primary`, ou du premier sans `primary`, en pourcentage. Par défaut, 50. */
	declare position: number;

	/** Panneaux côte à côte (`horizontal`) ou l'un sur l'autre (`vertical`). */
	declare orientation: "horizontal" | "vertical";

	/** Panneau qui garde sa taille quand la fenêtre change. Sans lui, les deux gardent leur part. */
	declare primary: "start" | "end" | undefined;

	/** Places qui attirent le séparateur, séparées par des espaces, par exemple `"200px 50%"`. */
	declare snap: string | undefined;

	/** Fige le séparateur. */
	declare disabled: boolean;

	/** Nom du séparateur pour un lecteur d'écran. Par défaut, « Redimensionner ». */
	declare label: string;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	/** Place réelle du séparateur, une fois les bornes appliquées. */
	private shownPosition = 50;
	private positionBeforeMove: number | undefined;
	private readonly drag: PointerDrag = new PointerDrag(this, ({ startValue, horizontal, vertical }) => {
		if (this.disabled) this.drag.stop();
		else this.follow(startValue, this.orientation === "vertical" ? vertical : horizontal * this.inlineDirection);
	});

	constructor() {
		super();
		this.localize = new AdsLocalizeController(this);
		this.label = "";
		rememberDefaults(this);
	}

	/** Sens des panneaux côte à côte : 1 de gauche à droite, -1 de droite à gauche. */
	private get inlineDirection(): 1 | -1 {
		return this.localize.dir() === "rtl" ? -1 : 1;
	}

	/** Sens dans lequel le panneau qui porte `position` grandit. */
	private get growth(): 1 | -1 {
		return this.primary === "end" ? -1 : 1;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		if (changedProperties.has("orientation")) {
			this.detectSize();
			this.cachedPositionInPixels = this.percentageToPixels(this.position);
		}
		this.readShownPosition();
	}

	/**
	 * Web Awesome émet aussi l'événement quand l'application déplace le séparateur.
	 *
	 * @internal
	 */
	override handlePositionChange(): void {
		this.detectSize();
		this.cachedPositionInPixels = this.percentageToPixels(this.position);
	}

	/**
	 * Sans la bordure ni la marge intérieure, hors desquelles les panneaux se partagent la place.
	 *
	 * @internal
	 */
	override detectSize(): void {
		const { paddingTop, paddingBottom, paddingLeft, paddingRight } = getComputedStyle(this);
		const [available, ...paddings] =
			this.orientation === "vertical"
				? [this.clientHeight, paddingTop, paddingBottom]
				: [this.clientWidth, paddingLeft, paddingRight];
		this.size = Math.max(
			paddings.reduce((size, padding) => size - Number.parseFloat(padding), available),
			0,
		);
	}

	/**
	 * Web Awesome inverse les panneaux de droite à gauche, alors que la grille le fait déjà.
	 *
	 * @internal
	 */
	override updateStyles(): void {
		const divider = "var(--divider-width)";
		const wanted = `clamp(var(--min), ${String(this.position)}% - ${divider} / 2, var(--max))`;
		const primary = `clamp(0%, ${wanted}, 100% - ${divider})`;
		const tracks = this.primary === "end" ? `auto ${divider} ${primary}` : `${primary} ${divider} auto`;
		this.style.gridTemplateRows = this.orientation === "vertical" ? tracks : "";
		this.style.gridTemplateColumns = this.orientation === "vertical" ? "" : tracks;
	}

	/**
	 * Une taille nulle, dans une zone cachée, ferait perdre sa place au séparateur.
	 *
	 * @internal
	 */
	override handleResize(entries: ResizeObserverEntry[]): void {
		const { width = 0, height = 0 } = entries[0]?.contentRect ?? {};
		const size = this.orientation === "vertical" ? height : width;
		if (size === 0) return;
		if (!this.cachedPositionInPixels) {
			this.size = size;
			this.cachedPositionInPixels = this.percentageToPixels(this.position);
		}
		super.handleResize(entries);
		// Sans panneau fixe, la taille à garder est celle du moment : `primary` peut être donné plus tard
		if (!this.primary) this.cachedPositionInPixels = this.percentageToPixels(this.position);
		this.requestUpdate();
	}

	private readShownPosition(): void {
		const shownPosition = this.measurePosition();
		if (shownPosition === undefined) return;
		const positionBefore = this.positionBeforeMove;
		this.positionBeforeMove = undefined;
		if (Math.abs(shownPosition - this.shownPosition) > measureTolerance) {
			this.shownPosition = shownPosition;
			this.requestUpdate();
		}
		if (positionBefore === undefined) return;
		// Au-delà d'une borne, le séparateur n'a pas suivi : la position redevient celle que l'on voit
		if (Math.abs(shownPosition - this.position) > measureTolerance) this.position = shownPosition;
		if (Math.abs(shownPosition - positionBefore) <= measureTolerance) return;
		this.dispatchEvent(new CustomEvent("ads-reposition", { detail: { position: this.position } }));
	}

	private measurePosition(): number | undefined {
		const dimension = this.orientation === "vertical" ? "height" : "width";
		const [start = 0, divider = 0, end = 0] = Array.from(
			this.shadowRoot?.querySelectorAll(".start, .divider, .end") ?? [],
			(part) => part.getBoundingClientRect()[dimension],
		);
		const size = start + divider + end;
		if (size === 0) return undefined;
		return (((this.primary === "end" ? end : start) + divider / 2) / size) * 100;
	}

	private moveTo(position: number): void {
		this.positionBeforeMove ??= this.shownPosition;
		this.position = Math.min(Math.max(position, 0), 100);
	}

	private follow(startPosition: number, distance: number): void {
		const pixels = this.percentageToPixels(startPosition) + distance * this.growth;
		const places = (this.snap ?? "").split(/\s+/).filter(Boolean);
		const snapped = places
			.map((place) =>
				place.endsWith("%") ? this.percentageToPixels(Number.parseFloat(place)) : Number.parseFloat(place),
			)
			.find((place) => Math.abs(place - pixels) <= snapDistance);
		this.moveTo(((snapped ?? pixels) / this.size) * 100);
	}

	protected override render(): TemplateResult {
		this.updateStyles();
		const position = Math.round(this.shownPosition);
		return html`
			<div class="start" id="start"><slot name="start"></slot></div>
			<div
				class="divider"
				role="separator"
				tabindex=${this.disabled ? nothing : "0"}
				lang=${this.localize.langOf(this.label)}
				aria-label=${this.label || this.localize.term("resize")}
				aria-orientation=${this.orientation === "vertical" ? "horizontal" : "vertical"}
				aria-controls=${this.primary === "end" ? "end" : "start"}
				aria-disabled=${this.disabled ? "true" : nothing}
				aria-valuemin="0"
				aria-valuemax="100"
				aria-valuenow=${position}
				aria-valuetext=${this.localize.number(position / 100, { style: "percent" })}
				@keydown=${this.handleDividerKeyDown}
				@pointerdown=${this.handleDividerPress}
			>
				${
					this.disabled
						? nothing
						: html`<wa-icon
								class="grip"
								library="system"
								name="grip-vertical"
								@wa-load=${stopPropagation}
								@wa-error=${stopPropagation}
							></wa-icon>`
				}
			</div>
			<div class="end" id="end"><slot name="end"></slot></div>
		`;
	}

	private readonly handleDividerKeyDown = (event: KeyboardEvent): void => {
		if (this.disabled) return;
		const step = (event.shiftKey ? largeKeyStep : keyStep) * this.growth;
		const inlineStep = step * this.inlineDirection;
		const isVertical = this.orientation === "vertical";
		const targets: Partial<Record<string, number>> = {
			...(isVertical
				? { ArrowUp: this.shownPosition - step, ArrowDown: this.shownPosition + step }
				: { ArrowLeft: this.shownPosition - inlineStep, ArrowRight: this.shownPosition + inlineStep }),
			Home: 0,
			End: 100,
		};
		const target = targets[event.key];
		if (target === undefined) return;
		event.preventDefault();
		this.moveTo(target);
	};

	private readonly handleDividerPress = (event: PointerEvent): void => {
		if (this.disabled) return;
		this.shadowRoot?.querySelector<HTMLElement>(".divider")?.focus({ preventScroll: true });
		this.drag.start(event, this.shownPosition);
	};
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-split-panel", AdsSplitPanel);

declare global {
	interface HTMLElementTagNameMap {
		"ads-split-panel": AdsSplitPanel;
	}
}
