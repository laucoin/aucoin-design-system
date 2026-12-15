import type { LitElement } from "lit";

/** Temps laissé à un lecteur d'écran pour prendre un message ; ensuite, il serait lu comme s'il était encore vrai. */
const messageDuration = 2000;

/** Message à afficher dans la zone `role="status"` d'un composant, le temps d'être annoncé. */
export class Announcer {
	message = "";

	private pendingMessages: string[] = [];
	private clearTimer: ReturnType<typeof setTimeout> | undefined;

	constructor(private readonly host: LitElement) {}

	/** Plusieurs messages au même moment se lisent à la suite, sans que le dernier efface les autres. */
	announce(message: string): void {
		this.pendingMessages.push(message);
		if (this.pendingMessages.length > 1) return;
		this.show("");
		setTimeout(() => {
			this.show(this.pendingMessages.join(". "));
			this.pendingMessages = [];
			this.clearTimer = setTimeout(() => {
				this.show("");
			}, messageDuration);
		});
	}

	private show(message: string): void {
		clearTimeout(this.clearTimer);
		this.message = message;
		this.host.requestUpdate();
	}
}
