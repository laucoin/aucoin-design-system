import { css, html, LitElement, type PropertyValues } from "lit";

import { Announcer } from "../../announcer.js";
import { AdsLocalizeController } from "../../i18n.js";
import { AdsStep } from "../step/step.js";

/** Sens du parcours. */
export type AdsStepperOrientation = "horizontal" | "vertical";

/** Largeur minimale d'une étape horizontale, en taille de texte : en dessous, les étapes s'empilent. */
const minimumStepWidth = 8;

/**
 * Parcours en plusieurs étapes : ce qui est fait, où en est l'utilisateur, ce qui reste. Ses étapes sont des `ads-step`.
 *
 * Le contenu de chaque étape et les boutons pour avancer restent à l'application, qui change `active` et met `completed`
 * sur l'étape finie. Avec `clickable`, l'utilisateur va lui-même à une étape ; `linear` garde verrouillées celles qui
 * suivent la première étape non faite.
 *
 * ```html
 * <ads-stepper label="Demande de devis" active="travaux">
 * 	<ads-step name="client" completed>Client</ads-step>
 * 	<ads-step name="travaux">Travaux</ads-step>
 * 	<ads-step name="envoi">Envoi</ads-step>
 * </ads-stepper>
 * ```
 *
 * @element ads-stepper
 *
 * @slot - Étapes du parcours : des `ads-step`.
 *
 * @fires {{ name: string }} ads-step-change - L'utilisateur choisit une étape ; le parcours change ensuite `active` lui-même.
 * Annulable : l'étape active reste alors la même.
 */
export class AdsStepper extends LitElement {
	static override properties = {
		active: { reflect: true },
		orientation: { reflect: true },
		linear: { type: Boolean, reflect: true },
		clickable: { type: Boolean, reflect: true },
		label: { reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static override styles = css`
		:host {
			display: block;
			font-size: var(--wa-font-size-m);
		}

		:host([hidden]) {
			display: none;
		}

		.steps {
			display: flex;
		}

		.steps.vertical {
			flex-direction: column;
		}

		.vertical ::slotted(ads-step) {
			flex: none;
		}

		.announcement {
			position: absolute;
			inline-size: 1px;
			block-size: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	`;

	/** Nom de l'étape en cours. Sans lui, c'est la première. Tant que l'étape demandée n'existe pas, la précédente reste. */
	declare active: string;

	/** Sens du parcours. `horizontal` s'empile de lui-même quand la place manque. */
	declare orientation: AdsStepperOrientation;

	/** Une étape se débloque quand la précédente est faite. */
	declare linear: boolean;

	/** L'utilisateur peut aller à une étape en l'activant. */
	declare clickable: boolean;

	/** Nom du parcours pour un lecteur d'écran. Par défaut, « Étapes ». */
	declare label: string;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);
	private readonly announcer: Announcer = new Announcer(this);
	private isStacked = false;
	private activeStep: AdsStep | undefined;
	private readonly sizeObserver = new ResizeObserver(() => {
		requestAnimationFrame(() => {
			this.updateStacking();
		});
	});

	constructor() {
		super();
		this.active = "";
		this.orientation = "horizontal";
		this.linear = false;
		this.clickable = false;
		this.label = "";
	}

	private get steps(): AdsStep[] {
		return Array.from(this.children)
			.filter((child) => child instanceof AdsStep)
			.filter((step) => !step.hidden);
	}

	private get isVertical(): boolean {
		return this.orientation === "vertical" || this.isStacked;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.sizeObserver.observe(this);
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.sizeObserver.disconnect();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.placeSteps();
		const isKnown = this.steps.length === 0 || this.active === "" || this.activeStep?.name === this.active;
		if (changedProperties.has("active") && !isKnown) {
			console.warn(`ads-stepper : aucune étape ne s'appelle « ${this.active} ».`, this);
		}
	}

	private placeSteps(): void {
		this.updateActiveStep();
		const { steps, activeStep, isVertical, localize } = this;
		const firstToDo = steps.findIndex((step) => !step.completed);
		for (const [index, step] of steps.entries()) {
			step.setPlace({
				localize,
				lang: localize.lang(),
				position: index + 1,
				count: steps.length,
				isActive: step === activeStep,
				isLocked: this.linear && firstToDo !== -1 && index > firstToDo,
				isClickable: this.clickable,
				isVertical,
			});
		}
	}

	private updateActiveStep(): void {
		const { steps, activeStep } = this;
		const kept = activeStep && steps.includes(activeStep) ? activeStep : steps[0];
		this.activeStep = steps.find((step) => step.name === this.active) ?? kept;
		if (!activeStep || !this.activeStep || this.activeStep === activeStep) return;
		const position = steps.indexOf(this.activeStep) + 1;
		const name = titleOf(this.activeStep);
		this.announcer.announce(this.localize.adsTerm("stepReached", position, steps.length, name));
	}

	private updateStacking(): void {
		const stepWidth = minimumStepWidth * Number.parseFloat(getComputedStyle(this).fontSize);
		const isStacked = this.offsetWidth < stepWidth * this.steps.length;
		if (isStacked === this.isStacked) return;
		this.isStacked = isStacked;
		this.requestUpdate();
	}

	/** @internal */
	updateStep(step: AdsStep, isStatusChanged: boolean): void {
		this.placeSteps();
		if (isStatusChanged && step.status) this.announcer.announce(`${titleOf(step)}, ${step.status}`);
	}

	/** @internal */
	requestStep(step: AdsStep): void {
		if (step === this.activeStep) return;
		const change = new CustomEvent("ads-step-change", { detail: { name: step.name }, cancelable: true });
		if (this.dispatchEvent(change)) this.active = step.name;
	}

	override render() {
		const label = this.label || this.localize.term("steps");
		const labelLanguage = this.localize.langOf(this.label);
		const steps = html`<div class="steps ${this.isVertical ? "vertical" : ""}" role="list">
			<slot @slotchange=${this.handleStepsChange}></slot>
		</div>`;
		return html`${
				this.clickable
					? html`<nav aria-label=${label} lang=${labelLanguage}>${steps}</nav>`
					: html`<div role="group" aria-label=${label} lang=${labelLanguage}>${steps}</div>`
			}
			<div class="announcement" role="status" lang=${this.localize.lang()}>${this.announcer.message}</div>`;
	}

	private readonly handleStepsChange = (): void => {
		this.updateStacking();
		this.requestUpdate();
	};
}

// Sans la description ni l'icône
function titleOf(step: AdsStep): string {
	return Array.from(step.childNodes)
		.filter((node) => (node instanceof Element ? !node.slot : node instanceof Text))
		.map((node) => node.textContent)
		.join("")
		.trim();
}

customElements.define("ads-stepper", AdsStepper);

declare global {
	interface HTMLElementTagNameMap {
		"ads-stepper": AdsStepper;
	}
}
