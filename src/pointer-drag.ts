import type { LitElement, ReactiveController } from "lit";

interface DragHost extends LitElement {
	customStates: { set(state: string, isActive: boolean): void };
}

/** Glissement en cours : la valeur réglée au moment de l'appui, et la distance parcourue depuis, en pixels du composant. */
interface DragProgress {
	startValue: number;
	horizontal: number;
	vertical: number;
}

/**
 * Glissement d'une poignée, de l'appui au relâchement d'un même pointeur : appuyer sans bouger ne déplace rien, un second
 * doigt non plus. Le composant porte l'état `dragging` pendant ce temps.
 */
export class PointerDrag implements ReactiveController {
	private press: PointerEvent | undefined;
	private startValue = 0;

	constructor(
		private readonly host: DragHost,
		private readonly move: (progress: DragProgress) => void,
	) {
		host.addController(this);
	}

	hostDisconnected(): void {
		this.stop();
	}

	start(event: PointerEvent, startValue: number): void {
		if (event.button !== 0 || this.press) return;
		this.press = event;
		this.startValue = startValue;
		this.host.customStates.set("dragging", true);
		document.addEventListener("pointermove", this.handleMove);
		document.addEventListener("pointerup", this.handleEnd);
		document.addEventListener("pointercancel", this.handleEnd);
	}

	stop(): void {
		this.press = undefined;
		this.host.customStates.set("dragging", false);
		document.removeEventListener("pointermove", this.handleMove);
		document.removeEventListener("pointerup", this.handleEnd);
		document.removeEventListener("pointercancel", this.handleEnd);
	}

	private readonly handleEnd = ({ pointerId }: PointerEvent): void => {
		if (pointerId === this.press?.pointerId) this.stop();
	};

	private readonly handleMove = (event: PointerEvent): void => {
		const { press } = this;
		if (press?.pointerId !== event.pointerId) return;
		// Bouton relâché hors de la fenêtre : la page n'a pas reçu pointerup
		if (event.buttons === 0) {
			this.stop();
			return;
		}
		// Un composant agrandi ou réduit par transform a ses propres pixels
		const scale = this.host.offsetWidth / this.host.getBoundingClientRect().width;
		this.move({
			startValue: this.startValue,
			horizontal: (event.clientX - press.clientX) * scale,
			vertical: (event.clientY - press.clientY) * scale,
		});
	};
}
