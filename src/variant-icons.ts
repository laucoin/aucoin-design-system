const variantIcons: Record<string, string> = {
	success: "circle-check",
	warning: "triangle-exclamation",
	danger: "circle-xmark",
};

/** Icône Font Awesome Free qui appuie le sens d'un message. */
export function variantIcon(variant: string): string {
	return variantIcons[variant] ?? "circle-info";
}
