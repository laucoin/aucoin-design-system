/** État d'un fichier : en attente, en cours d'envoi, envoyé, ou en échec. */
export type AdsFileStatus = "pending" | "uploading" | "uploaded" | "failed";

/** Fichier que l'application envoie elle-même, ou a déjà reçu. */
export interface AdsTrackedFile {
	name: string;
	/** Taille en octets. */
	size?: number | null | undefined;
	/**
	 * Adresse où le télécharger. Le serveur y répond avec `Content-Disposition: attachment` : sans cela, le fichier HTML
	 * ou SVG d'un autre utilisateur peut s'exécuter dans la session de celui qui l'ouvre.
	 */
	href?: string | undefined;
	/** `uploaded` par défaut. */
	status?: AdsFileStatus | undefined;
	/** Avancement de l'envoi, de 0 à 100. Absent, il est inconnu. */
	progress?: number | null | undefined;
	/** Pourquoi l'envoi a échoué. */
	error?: string | undefined;
	/** Fichier du navigateur, à garder pour un nouvel essai. En attente, il part avec le formulaire. */
	file?: File | undefined;
}

/** Fichier de la liste : choisi dans le navigateur, ou suivi par l'application. */
export type AdsFileItem = File | AdsTrackedFile;

const downloadProtocols = ["http:", "https:", "blob:"];

export function statusOf(item: AdsFileItem): AdsFileStatus {
	return item instanceof File ? "pending" : (item.status ?? "uploaded");
}

/** Fichier du navigateur, quand il est connu. */
export function browserFile(item: AdsFileItem): File | undefined {
	return item instanceof File ? item : (item.file ?? undefined);
}

/** Fichier que le formulaire envoie ; absent quand l'application s'en charge. */
export function fileToSend(item: AdsFileItem): File | undefined {
	return statusOf(item) === "pending" ? browserFile(item) : undefined;
}

/** Adresse de téléchargement, absente quand elle pourrait exécuter du code : `javascript:`, `data:`. */
export function downloadUrl(item: AdsFileItem): string | undefined {
	if (item instanceof File || !item.href) return undefined;
	if (!URL.canParse(item.href, document.baseURI)) return undefined;
	const url = new URL(item.href, document.baseURI);
	return downloadProtocols.includes(url.protocol) ? url.href : undefined;
}

/** Nom et état des fichiers à un moment donné : l'application peut modifier ses objets ensuite. */
export type FileSnapshot = ReadonlyMap<string, { name: string; status: AdsFileStatus }>;

/** Distingue deux fichiers du même nom par leur rang. */
function keysOf(items: readonly AdsFileItem[]): string[] {
	return items.map(({ name }, index) => {
		const rank = items.slice(0, index).filter((item) => item.name === name).length;
		return `${String(rank)} ${name}`;
	});
}

export function snapshotOf(items: readonly AdsFileItem[]): FileSnapshot {
	const keys = keysOf(items);
	return new Map(items.map((item, index) => [keys[index] ?? "", { name: item.name, status: statusOf(item) }]));
}

/** Fichiers dont l'envoi vient de finir, en bien ou en mal. */
export function justFinished(items: readonly AdsFileItem[], previous: FileSnapshot): AdsFileItem[] {
	const keys = keysOf(items);
	return items.filter((item, index) => {
		const status = statusOf(item);
		const before = previous.get(keys[index] ?? "");
		return before && before.status !== status && (status === "uploaded" || status === "failed");
	});
}

/** Noms des fichiers qui ne sont plus dans la liste. */
export function removedNames(items: readonly AdsFileItem[], previous: FileSnapshot): string[] {
	const keys = keysOf(items);
	return [...previous].filter(([key]) => !keys.includes(key)).map(([, { name }]) => name);
}
