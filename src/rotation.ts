import type { LitElement, ReactiveController } from "lit";

/** Défilement automatique d'un composant : une pause que l'utilisateur lève, et un arrêt le temps du survol. */
export class Rotation implements ReactiveController {
	isPaused = false;

	private isHovered = false;
	private delay: number | undefined;
	private timer: ReturnType<typeof setInterval> | undefined;

	constructor(
		private readonly host: LitElement,
		private readonly advance: () => void,
	) {
		host.addController(this);
	}

	hostDisconnected(): void {
		this.isHovered = false;
		this.schedule(undefined);
	}

	/** Avance à ce rythme, en millisecondes, ou s'arrête sans rythme. Le même rythme ne relance pas l'attente en cours. */
	run(delay: number | undefined): void {
		this.schedule(this.isPaused || this.isHovered ? undefined : delay);
	}

	/** Redonne une attente entière, après un changement fait par l'utilisateur. */
	restart(): void {
		const { delay } = this;
		this.schedule(undefined);
		this.schedule(delay);
	}

	pause(): void {
		this.isPaused = true;
		this.host.requestUpdate();
	}

	/** Demandée par l'utilisateur, la reprise l'emporte sur la souris restée sur le bouton. */
	resume(): void {
		this.isPaused = false;
		this.hold(false);
	}

	hold(isHovered: boolean): void {
		this.isHovered = isHovered;
		this.host.requestUpdate();
	}

	private schedule(delay: number | undefined): void {
		if (delay === this.delay) return;
		this.delay = delay;
		clearInterval(this.timer);
		if (delay === undefined) return;
		this.timer = setInterval(() => {
			if (this.host.checkVisibility()) this.advance();
		}, delay);
	}
}
