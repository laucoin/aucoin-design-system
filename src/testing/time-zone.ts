import { cdp } from "vitest/browser";

interface ChromiumSession {
	send(method: "Emulation.setTimezoneOverride", override: { timezoneId: string }): Promise<unknown>;
}

/** Règle le fuseau horaire de l'appareil pour la suite du test ; vide, celui de la machine. */
export async function emulateTimeZone(timeZone: string): Promise<void> {
	await (cdp() as unknown as ChromiumSession).send("Emulation.setTimezoneOverride", { timezoneId: timeZone });
}
