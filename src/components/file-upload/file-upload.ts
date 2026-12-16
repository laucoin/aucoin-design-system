import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { html, type PropertyValues } from "lit";
import { classMap } from "lit/directives/class-map.js";

import { rememberDefaults } from "../../default-options.js";
import "../progress-bar/progress-bar.js";
import { numberOr } from "../../number-or.js";
import { OwnField, ownFieldStyles } from "../../own-field.js";
import {
	type AdsFileItem,
	browserFile,
	type FileSnapshot,
	fileToSend,
	justFinished,
	removedNames,
	snapshotOf,
	statusOf,
} from "./file-item.js";
import { type AdsRejectedFile, droppedFiles, sortFiles } from "./file-selection.js";
import { describeRejection, readableName } from "./file-terms.js";
import { fileUploadStyles } from "./file-upload-styles.js";
import { describeStatus, renderFile } from "./render-file.js";

export type { AdsFileItem, AdsFileStatus, AdsTrackedFile } from "./file-item.js";
export type { AdsRejectedFile, AdsRejectionReason } from "./file-selection.js";

/**
 * Champ pour joindre des fichiers, choisis dans la fenêtre du système ou déposés. Les fichiers refusés sont nommés, avec la
 * raison. Sans `multiple`, un nouveau fichier remplace le précédent.
 *
 * Il s'envoie, se vérifie et se remet à zéro avec son formulaire, en `multipart/form-data` : voir `ads-input`.
 *
 * Le champ n'envoie rien lui-même : seuls les fichiers du navigateur partent, avec le formulaire. Une application qui envoie
 * elle-même un fichier le remplace dans `files` par un objet `{ name, size, file, status, progress }`, et le met à jour ; ceux
 * déjà sur le serveur s'y ajoutent avec `{ name, size, href }`. Ces objets ne partent pas avec le formulaire, et restent à la
 * remise à zéro, sauf avec `status: "pending"` : leur `file` part alors comme un fichier du navigateur.
 *
 * `accept`, `max-size` et `max-files` aident l'utilisateur, sans rien garantir : le type vient du nom du fichier, et une
 * requête peut se faire sans cette page. Le serveur contrôle le type, la taille et le nombre, lui aussi.
 *
 * @element ads-file-upload
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint` : types et taille acceptés, par exemple.
 *
 * @fires input - Un fichier est ajouté ou retiré ; `files` est à jour.
 * @fires change - Un fichier est ajouté ou retiré ; `files` est à jour.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 * @fires {{ files: AdsRejectedFile[] }} ads-reject - Des fichiers sont refusés, chacun avec sa raison : `type`, `size`,
 * `count` ou `duplicate`.
 * @fires {{ file: AdsFileItem }} ads-remove - Un fichier va être retiré, ou remplacé par un autre. Annulable : il reste alors.
 * @fires {{ file: AdsFileItem }} ads-retry - L'utilisateur demande un nouvel essai après un échec.
 */
export class AdsFileUpload extends OwnField {
	static properties = {
		label: { reflect: true },
		hint: { reflect: true },
		error: { reflect: true },
		name: { reflect: true },
		required: { type: Boolean, reflect: true },
		disabled: { type: Boolean },
		multiple: { type: Boolean, reflect: true },
		accept: { reflect: true },
		maxSize: { type: Number, attribute: "max-size", reflect: true },
		maxFiles: { type: Number, attribute: "max-files", reflect: true },
		lang: { reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
		files: { attribute: false },
		rejections: { state: true },
		announcement: { state: true },
		isDragging: { state: true },
	};

	static styles = [ownFieldStyles, fileUploadStyles];

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom des fichiers dans le formulaire envoyé. */
	declare name: string | null;

	/** Au moins un fichier est à joindre. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Accepte plusieurs fichiers : les nouveaux s'ajoutent aux précédents. */
	declare multiple: boolean;

	/** Types acceptés, séparés par des virgules : `.pdf`, `image/*`, `application/pdf`. Vide, tous. */
	declare accept: string;

	/** Taille maximale d'un fichier, en octets. À 0, sans limite. */
	declare maxSize: number;

	/** Nombre maximal de fichiers, avec `multiple`. À 0, sans limite. */
	declare maxFiles: number;

	/** Langue des libellés internes et des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	/**
	 * Fichiers de la liste : ceux du navigateur, et ceux que l'application suit. Pour les changer, donner une nouvelle liste.
	 */
	declare files: AdsFileItem[];

	declare private rejections: AdsRejectedFile[];
	declare private announcement: string;
	declare private isDragging: boolean;
	private focusedRow = -1;
	private knownFiles: FileSnapshot = new Map();

	constructor() {
		super();
		this.label = "";
		this.hint = "";
		this.name = null;
		this.required = false;
		this.multiple = false;
		this.accept = "";
		this.maxSize = 0;
		this.maxFiles = 0;
		this.files = [];
		this.rejections = [];
		this.announcement = "";
		this.isDragging = false;
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	private get nativeInput(): HTMLInputElement | null {
		return this.shadowRoot?.querySelector("input") ?? null;
	}

	/** Place le focus sur le bouton qui choisit les fichiers. */
	override focus(options?: FocusOptions): void {
		this.nativeInput?.focus(options);
	}

	// Un framework peut donner des textes ou rien
	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		this.maxSize = numberOr(this.maxSize, 0);
		this.maxFiles = numberOr(this.maxFiles, 0);
		if (typeof this.accept !== "string") this.accept = "";
		if (!Array.isArray(this.files)) this.files = [];
		if (changedProperties.has("files")) this.announceChanges();
		this.focusedRow = this.rows.findIndex((row) => row.matches(":focus-within"));
		super.willUpdate(changedProperties);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		// Le bouton qui avait le focus peut disparaître avec son fichier
		if (this.focusedRow >= 0 && !this.shadowRoot?.activeElement) this.focusRow(this.focusedRow);
	}

	/** Ce que l'application change elle-même : un envoi fini, un fichier retiré après coup. */
	private announceChanges(): void {
		const { files, knownFiles, localize } = this;
		const removed = removedNames(files, knownFiles).map((name) => localize.term("tagRemoved", readableName(name)));
		const finished = justFinished(files, knownFiles).map(
			(item) => `${readableName(item.name)}, ${describeStatus(localize, item)}`,
		);
		if (removed.length + finished.length > 0) this.announcement = [...removed, ...finished].join(". ");
		this.knownFiles = snapshotOf(files);
	}

	private get rows(): HTMLElement[] {
		return Array.from(this.shadowRoot?.querySelectorAll<HTMLElement>(".file") ?? []);
	}

	private focusRow(index: number): void {
		const row = this.rows[Math.min(index, this.rows.length - 1)];
		(row?.querySelector<HTMLElement>("wa-button") ?? this).focus();
	}

	override render() {
		return html`<span id="label"><slot name="label">${this.label}</slot></span>
			${this.renderZone()}
			<ads-field-error id="rejections" lang=${this.localize.lang()}>${this.renderRejections()}</ads-field-error>
			${this.files.length > 0 ? this.renderFiles() : ""}
			<div class="hidden" role="status" lang=${this.localize.lang()}>${this.announcement}</div>
			<div id="hint" ?hidden=${!this.hint && !this.hasSlotController.test("hint")}>
				<slot name="hint">${this.hint}</slot>
			</div>
			${super.render()}`;
	}

	private renderZone() {
		const { localize } = this;
		return html`<label
			class=${classMap({ zone: true, "is-dragging": this.isDragging })}
			lang=${localize.lang()}
			@dragover=${this.handleDragOver}
			@dragleave=${this.handleDragLeave}
			@drop=${this.handleDrop}
		>
			<input
				type="file"
				class="hidden"
				aria-labelledby="label prompt"
				accept=${this.accept}
				?multiple=${this.multiple}
				?disabled=${this.disabled}
				?required=${this.required && !this.hasFile}
				@input=${stopEvent}
				@change=${this.handleChoice}
			/>
			<wa-icon library="system" name="upload" variant="solid"></wa-icon>
			<span id="prompt" class="prompt">${localize.adsTerm(this.multiple ? "chooseFiles" : "chooseFile")}</span>
			<span>${localize.adsTerm("dropFiles")}</span>
		</label>`;
	}

	private renderRejections() {
		const limits = { accept: this.accept, maxSize: this.maxSize, maxFiles: this.fileLimit };
		return this.rejections.map((rejection) => html`<div>${describeRejection(this.localize, rejection, limits)}</div>`);
	}

	private renderFiles() {
		const actions = {
			localize: this.localize,
			isDisabled: this.disabled,
			remove: (item: AdsFileItem) => void this.removeFile(item),
			retry: (item: AdsFileItem) => {
				this.dispatchEvent(new CustomEvent("ads-retry", { detail: { file: item }, bubbles: true }));
			},
		};
		return html`<ul
			class="files"
			role="list"
			lang=${this.localize.lang()}
			aria-label=${this.localize.adsTerm("chosenFiles")}
		>
			${this.files.map((item) => renderFile(item, actions))}
		</ul>`;
	}

	/** @internal */
	override get describedControl(): HTMLElement | null {
		return this.nativeInput;
	}

	private get fileLimit(): number {
		if (!this.multiple) return 1;
		return this.maxFiles > 0 ? this.maxFiles : Infinity;
	}

	private async addFiles(files: File[]): Promise<void> {
		if (this.disabled || files.length === 0) return;
		const kept = this.multiple ? this.files : [];
		const { accepted, rejected } = sortFiles(files, {
			accept: this.accept,
			maxSize: this.maxSize,
			remaining: this.fileLimit - kept.length,
			chosen: kept.map(browserFile).filter((file) => file !== undefined),
		});
		this.rejections = rejected;
		const isReplacing = !this.multiple && accepted.length > 0;
		if (accepted.length > 0 && (!isReplacing || this.files.every((item) => this.isRemovalAllowed(item)))) {
			const names = accepted.map(({ name }) => readableName(name)).join(", ");
			await this.changeFiles([...kept, ...accepted], this.localize.term("tagAdded", names));
		}
		if (rejected.length > 0) {
			this.dispatchEvent(new CustomEvent("ads-reject", { detail: { files: rejected }, bubbles: true }));
		}
	}

	private isRemovalAllowed(item: AdsFileItem): boolean {
		const remove = new CustomEvent("ads-remove", { detail: { file: item }, bubbles: true, cancelable: true });
		return this.dispatchEvent(remove);
	}

	private async removeFile(file: AdsFileItem): Promise<void> {
		if (!this.isRemovalAllowed(file)) return;
		this.rejections = [];
		await this.changeFiles(
			this.files.filter((other) => other !== file),
			this.localize.term("tagRemoved", readableName(file.name)),
		);
	}

	private async changeFiles(files: AdsFileItem[], announcement: string): Promise<void> {
		this.files = files;
		this.knownFiles = snapshotOf(files);
		this.announcement = announcement;
		// L'application peut envoyer le formulaire dès l'événement
		await this.updateComplete;
		for (const name of ["input", "change"]) this.dispatchEvent(new Event(name, { bubbles: true, composed: true }));
	}

	private readonly handleChoice = (event: Event): void => {
		event.stopPropagation();
		const input = event.target as HTMLInputElement;
		const files = Array.from(input.files ?? []);
		// Vidé, le contrôle natif signale aussi le même fichier choisi de nouveau
		input.value = "";
		void this.addFiles(files);
	};

	// Sans cela, le navigateur quitterait la page pour ouvrir le fichier, même sur un champ désactivé
	private readonly handleDragOver = (event: DragEvent): void => {
		if (!event.dataTransfer?.types.includes("Files")) return;
		event.preventDefault();
		event.dataTransfer.dropEffect = this.disabled ? "none" : "copy";
		this.isDragging = !this.disabled;
	};

	private readonly handleDragLeave = (event: DragEvent): void => {
		const zone = event.currentTarget as HTMLElement;
		if (!(event.relatedTarget instanceof Node && zone.contains(event.relatedTarget))) this.isDragging = false;
	};

	private readonly handleDrop = (event: DragEvent): void => {
		event.preventDefault();
		this.isDragging = false;
		void this.addFiles(droppedFiles(event.dataTransfer?.items ?? []));
	};

	private get filesToSend(): File[] {
		return this.files.map(fileToSend).filter((file) => file !== undefined);
	}

	private get trackedFiles(): AdsFileItem[] {
		return this.files.filter((item) => !fileToSend(item));
	}

	/** @internal */
	groupFormValue(): FormData {
		const formData = new FormData();
		for (const file of this.name ? this.filesToSend : []) formData.append(this.name ?? "", file);
		return formData;
	}

	/** @internal */
	groupState(): FormData {
		const state = new FormData();
		for (const file of this.filesToSend) state.append("files", file);
		return state;
	}

	/** @internal */
	formStateRestoreCallback(state: FormData): void {
		const restored = state.getAll("files").filter((file) => file instanceof File);
		this.files = [...this.trackedFiles, ...restored];
	}

	// Un fichier en échec n'est pas arrivé : il ne suffit pas
	private get hasFile(): boolean {
		return this.files.some((item) => statusOf(item) !== "failed");
	}

	/** @internal */
	groupValidity(): ValidityStateFlags {
		return this.required && !this.hasFile ? { valueMissing: true } : {};
	}

	/** @internal */
	override formResetCallback(): void {
		this.files = this.trackedFiles;
		this.knownFiles = snapshotOf(this.files);
		this.rejections = [];
		this.announcement = "";
		super.formResetCallback();
	}
}

function stopEvent(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-file-upload", AdsFileUpload);

declare global {
	interface HTMLElementTagNameMap {
		"ads-file-upload": AdsFileUpload;
	}
}
