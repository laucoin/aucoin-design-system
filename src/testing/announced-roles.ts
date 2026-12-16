import { cdp } from "vitest/browser";

interface FrameTree {
	frame: { id: string };
	childFrames?: FrameTree[];
}

interface AccessibilityNode {
	ignored: boolean;
	role?: { value: string };
	name?: { value: string };
	properties?: { name: string; value: { value: unknown } }[];
}

interface ChromiumSession {
	send(method: "Page.getFrameTree"): Promise<{ frameTree: FrameTree }>;
	send(method: "Accessibility.getFullAXTree", frame: { frameId: string }): Promise<{ nodes: AccessibilityNode[] }>;
}

/**
 * Noms des éléments d'un rôle, tels que Chromium les donne à un lecteur d'écran. `getByRole` ne voit pas un rôle posé
 * par `ElementInternals`.
 */
export async function announcedNames(role: string): Promise<string[]> {
	return (await announcedNodes(role)).map((node) => node.name?.value ?? "");
}

/** Niveau annoncé de chaque élément d'un rôle, par son nom. */
export async function announcedLevels(role: string): Promise<Record<string, unknown>> {
	const levelOf = (node: AccessibilityNode) => node.properties?.find(({ name }) => name === "level")?.value.value;
	return Object.fromEntries((await announcedNodes(role)).map((node) => [node.name?.value ?? "", levelOf(node)]));
}

async function announcedNodes(role: string): Promise<AccessibilityNode[]> {
	const session = cdp() as unknown as ChromiumSession;
	const { frameTree } = await session.send("Page.getFrameTree");
	// Vitest joue chaque test dans un cadre de sa page
	const frames = frameTree.childFrames ?? [frameTree];
	const trees = await Promise.all(
		frames.map(({ frame }) => session.send("Accessibility.getFullAXTree", { frameId: frame.id })),
	);
	return trees.flatMap(({ nodes }) => nodes).filter((node) => !node.ignored && node.role?.value === role);
}
