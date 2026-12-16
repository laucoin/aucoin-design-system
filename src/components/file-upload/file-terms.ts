import type { AdsLocalizeController } from "../../i18n.js";
import { acceptedTypes, type AdsRejectedFile } from "./file-selection.js";

const sizeUnits = ["byte", "kilobyte", "megabyte", "gigabyte"];
const unitStep = 1024;

/** Taille d'un fichier, dans l'unité la plus lisible : « 2,4 Mo ». */
export function formatFileSize(localize: AdsLocalizeController, bytes: number): string {
	const exponent = Math.floor(Math.log(Math.max(bytes, 1)) / Math.log(unitStep));
	const index = Math.min(exponent, sizeUnits.length - 1);
	return localize.number(bytes / unitStep ** index, {
		style: "unit",
		unit: sizeUnits[index] ?? "byte",
		unitDisplay: "short",
		maximumFractionDigits: index > 0 ? 1 : 0,
	});
}

const extensions: Record<string, string> = {
	"application/msword": ".doc",
	"application/pdf": ".pdf",
	"application/vnd.ms-excel": ".xls",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
	"application/zip": ".zip",
	"image/jpeg": ".jpg",
	"image/png": ".png",
	"text/csv": ".csv",
	"text/plain": ".txt",
};

const directionMarks = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

/** Nom à afficher, sans les caractères invisibles qui feraient lire « facture.pdf » à la place d'un `.exe`. */
export function readableName(name: string): string {
	return name.replace(directionMarks, "");
}

/** Types acceptés, tels que l'utilisateur les connaît : « images, .pdf ». */
function describeTypes(localize: AdsLocalizeController, accept: string): string {
	const families: Record<string, string> = {
		"image/*": localize.adsTerm("imageFiles"),
		"video/*": localize.adsTerm("videoFiles"),
		"audio/*": localize.adsTerm("audioFiles"),
	};
	return acceptedTypes(accept)
		.map((type) => families[type] ?? extensions[type] ?? type)
		.join(", ");
}

/** Pourquoi un fichier est refusé, et ce que le champ accepte. */
export function describeRejection(
	localize: AdsLocalizeController,
	{ file, reason }: AdsRejectedFile,
	limits: { accept: string; maxSize: number; maxFiles: number },
): string {
	const name = readableName(file.name);
	switch (reason) {
		case "type":
			return localize.adsTerm("fileTypeRejected", name, describeTypes(localize, limits.accept));
		case "size":
			return localize.adsTerm("fileTooLarge", name, formatFileSize(localize, limits.maxSize));
		case "count":
			return localize.adsTerm("tooManyFiles", name, limits.maxFiles);
		case "duplicate":
			return localize.term("tagAlreadyAdded", name);
	}
}
