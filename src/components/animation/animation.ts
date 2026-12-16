import WaAnimation from "@awesome.me/webawesome/dist/components/animation/animation.js";
import { animations } from "@awesome.me/webawesome/dist/components/animation/animations.js";
import type { LitElement } from "lit";
import { rememberDefaults } from "../../default-options.js";

/** Ce que le composant utilise de `wa-animation`, en partie privé dans ses types. */
interface AnimationBehaviour extends LitElement {
	animation: Animation | undefined;
	name: string;
	play: boolean;
	delay: number;
	direction: PlaybackDirection;
	iterations: number;
	createAnimation(): Promise<boolean>;
	destroyAnimation(): void;
	handlePlayChange(): boolean;
	handleSlotChange(): void;
}

const AnimationBase = WaAnimation as unknown as new () => AnimationBehaviour;

const keyframesByName = animations as unknown as Partial<Record<string, Keyframe[]>>;

/**
 * Anime un élément pour attirer l'œil sur un changement. L'animation se joue quand `play` passe à vrai ; `play` repasse à faux
 * tout seul à la fin.
 *
 * Elle ne porte aucune information à elle seule : dire aussi le changement par un texte. Elle ne cache rien non plus : après une
 * animation de sortie, l'élément revient, à l'application de le retirer sur `ads-finish`.
 *
 * Au-delà de cinq secondes, ou sans fin, l'application offre un moyen de l'arrêter (WCAG 2.2.2). Ne pas répéter `flash` ni les
 * autres clignotements : plus de trois par seconde peuvent provoquer une crise (WCAG 2.3.1).
 *
 * Chez un utilisateur qui réduit les animations, l'élément ne bouge pas et `ads-finish` est émis aussitôt.
 *
 * @element ads-animation
 *
 * @slot - Élément à animer ; un seul.
 *
 * @fires {CustomEvent} ads-start - L'animation commence.
 * @fires {CustomEvent} ads-finish - L'animation est terminée.
 * @fires {CustomEvent} ads-cancel - L'animation est arrêtée avant sa fin.
 */
export class AdsAnimation extends AnimationBase {
	static properties = {
		name: { reflect: true },
		play: { type: Boolean, reflect: true },
		duration: { type: Number, reflect: true },
		easing: { reflect: true },
		delay: { type: Number, reflect: true },
		iterations: { type: Number, reflect: true },
		direction: { reflect: true },
	};

	/** Animation de Web Awesome, par exemple `fadeIn`, `bounce` ou `shakeX`. */
	declare name: string;

	/** Joue l'animation ; la remettre à faux l'arrête. */
	declare play: boolean;

	/** Durée d'un passage, en millisecondes. Par défaut, celle des jetons. */
	declare duration: number | undefined;

	/** Rythme, comme `animation-timing-function` en CSS. Par défaut, celui des jetons. */
	declare easing: string | undefined;

	/** Attente avant le début, en millisecondes. */
	declare delay: number;

	/** Nombre de passages. Par défaut, 1 ; `Infinity` pour une animation sans fin. */
	declare iterations: number;

	/** Sens de lecture : `normal`, `reverse`, `alternate` ou `alternate-reverse`. */
	declare direction: PlaybackDirection;

	private isStartPlanned = false;
	private readonly reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

	constructor() {
		super();
		this.duration = undefined;
		this.easing = undefined;
		this.iterations = 1;
		rememberDefaults(this);
	}

	/**
	 * Web Awesome prépare l'animation même à l'arrêt. Ici, elle n'existe que le temps d'être jouée, et des réglages changés
	 * ensemble ne la lancent qu'une fois.
	 *
	 * @internal
	 */
	override createAnimation(): Promise<boolean> {
		if (this.play && !this.isStartPlanned) {
			this.isStartPlanned = true;
			queueMicrotask(() => {
				this.isStartPlanned = false;
				this.start();
			});
		}
		return Promise.resolve(this.play);
	}

	/** @internal */
	override connectedCallback(): void {
		super.connectedCallback();
		this.reducedMotion.addEventListener("change", this.handleMotionChange);
	}

	/** @internal */
	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.reducedMotion.removeEventListener("change", this.handleMotionChange);
	}

	// Réglage changé pendant une animation sans fin : elle se termine aussitôt
	private readonly handleMotionChange = (): void => {
		if (this.animation) void this.createAnimation();
	};

	/** @internal */
	override destroyAnimation(): void {
		const { animation } = this;
		this.animation = undefined;
		animation?.cancel();
	}

	/** @internal */
	override handlePlayChange(): boolean {
		if (this.play) void this.createAnimation();
		else this.interrupt();
		return this.play;
	}

	/**
	 * Le premier affichage remplit aussi le slot : l'animation déjà lancée sur le même élément continue.
	 *
	 * @internal
	 */
	override handleSlotChange(): void {
		const animatedElement = this.animation?.effect instanceof KeyframeEffect ? this.animation.effect.target : undefined;
		if (animatedElement && animatedElement === this.slottedElement) return;
		const wasPlaying = this.animation !== undefined;
		this.interrupt();
		if (wasPlaying && !this.slottedElement) this.play = false;
		void this.createAnimation();
	}

	private get slottedElement(): Element | undefined {
		return this.shadowRoot?.querySelector("slot")?.assignedElements()[0];
	}

	private start(): void {
		const element = this.slottedElement;
		if (!this.play || !this.isConnected || !element) return;
		const keyframes = keyframesByName[this.name];
		if (!Array.isArray(keyframes)) {
			this.refuse(`animation « ${this.name} » inconnue`);
			return;
		}
		this.interrupt();
		try {
			this.follow(element.animate(keyframes, this.timing()));
		} catch (error) {
			this.refuse(String(error));
		}
	}

	private refuse(reason: string): void {
		console.warn(`ads-animation : ${reason}. Rien ne bouge.`, this);
		this.play = false;
	}

	private interrupt(): void {
		if (!this.animation) return;
		this.destroyAnimation();
		this.signal("ads-cancel");
	}

	private follow(animation: Animation): void {
		this.animation = animation;
		animation.addEventListener("finish", () => {
			this.finishAnimation(animation);
		});
		this.signal("ads-start");
	}

	private finishAnimation(animation: Animation): void {
		if (animation !== this.animation) return;
		this.animation = undefined;
		this.play = false;
		this.signal("ads-finish");
	}

	// Après la mise à jour : une application qui rejoue l'animation dans son écouteur change alors vraiment `play`
	private signal(name: "ads-start" | "ads-finish" | "ads-cancel"): void {
		void this.updateComplete.then(() => this.dispatchEvent(new CustomEvent(name)));
	}

	private timing(): KeyframeAnimationOptions {
		if (this.reducedMotion.matches) return { duration: 0 };
		const style = getComputedStyle(this);
		const easing = this.easing ?? "";
		return {
			duration: this.duration ?? toMilliseconds(style.getPropertyValue("--wa-transition-slow")),
			easing: easing === "" ? style.getPropertyValue("--wa-transition-easing").trim() : easing,
			delay: this.delay,
			direction: this.direction,
			iterations: this.iterations,
		};
	}
}

function toMilliseconds(duration: string): number {
	const value = Number.parseFloat(duration);
	return duration.trim().endsWith("ms") ? value : value * 1000;
}

customElements.define("ads-animation", AdsAnimation);

declare global {
	interface HTMLElementTagNameMap {
		"ads-animation": AdsAnimation;
	}
}
