/** Raison d'un refus : type, taille, nombre de fichiers, ou fichier déjà choisi. */
export type AdsRejectionReason = "type" | "size" | "count" | "duplicate";

/** Fichier refusé, et pourquoi. */
export interface AdsRejectedFile {
	file: File;
	reason: AdsRejectionReason;
}

/** Ce que le champ accepte. */
export interface SelectionRules {
	accept: string;
	maxSize: number;
	/** Nombre de fichiers qui peuvent encore s'ajouter. */
	remaining: number;
	chosen: readonly File[];
}

const everyType = ["*", "*/*"];

/** Types d'un attribut `accept`, en minuscules. Vide, tous les fichiers sont acceptés. */
export function acceptedTypes(accept: string): string[] {
	const types = accept
		.split(",")
		.map((type) => type.trim().toLowerCase())
		.filter(Boolean);
	return types.some((type) => everyType.includes(type)) ? [] : types;
}

/** Fichiers déposés, sans les dossiers : le navigateur les donne comme des fichiers, impossibles à envoyer. */
export function droppedFiles(items: Iterable<DataTransferItem>): File[] {
	return Array.from(items)
		.filter((item) => item.kind === "file" && !item.webkitGetAsEntry()?.isDirectory)
		.map((item) => item.getAsFile())
		.filter((file) => file !== null);
}

function isAcceptedType(file: File, types: string[]): boolean {
	const name = file.name.toLowerCase();
	const fileType = file.type.toLowerCase();
	return types.some((type) => {
		if (type.startsWith(".")) return name.endsWith(type);
		return type.endsWith("/*") ? fileType.startsWith(type.slice(0, -1)) : fileType === type;
	});
}

function isSameFile(file: File, other: File): boolean {
	return file.name === other.name && file.size === other.size && file.lastModified === other.lastModified;
}

/** Sépare les fichiers choisis ou déposés : ceux qui s'ajoutent, et ceux qui sont refusés. */
export function sortFiles(
	files: readonly File[],
	rules: SelectionRules,
): { accepted: File[]; rejected: AdsRejectedFile[] } {
	const types = acceptedTypes(rules.accept);
	const accepted: File[] = [];
	const rejected: AdsRejectedFile[] = [];
	const refusalOf = (file: File): AdsRejectionReason | undefined => {
		if (types.length > 0 && !isAcceptedType(file, types)) return "type";
		if (rules.maxSize > 0 && file.size > rules.maxSize) return "size";
		if ([...rules.chosen, ...accepted].some((other) => isSameFile(file, other))) return "duplicate";
		return accepted.length >= rules.remaining ? "count" : undefined;
	};
	for (const file of files) {
		const reason = refusalOf(file);
		if (reason) rejected.push({ file, reason });
		else accepted.push(file);
	}
	return { accepted, rejected };
}
