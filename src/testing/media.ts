import { cdp } from "vitest/browser";

interface ChromiumSession {
	send(method: "Emulation.setEmulatedMedia", media: { features: { name: string; value: string }[] }): Promise<unknown>;
}

type MediaPreferences = Partial<{ "prefers-reduced-motion": "reduce"; "forced-colors": "active" }>;

/** Règle les préférences d'affichage de l'utilisateur pour la suite du test ; une préférence absente est remise à zéro. */
export async function emulateMedia(preferences: MediaPreferences): Promise<void> {
	await (cdp() as unknown as ChromiumSession).send("Emulation.setEmulatedMedia", {
		features: [
			{ name: "prefers-reduced-motion", value: preferences["prefers-reduced-motion"] ?? "" },
			{ name: "forced-colors", value: preferences["forced-colors"] ?? "" },
		],
	});
}
