import { html, nothing, type TemplateResult } from "lit";

import type { AdsLocalizeController } from "../../i18n.js";
import { type AdsFileItem, downloadUrl, statusOf } from "./file-item.js";
import { formatFileSize, readableName } from "./file-terms.js";

/** Ce que la liste peut faire d'un fichier. */
export interface FileActions {
	localize: AdsLocalizeController;
	isDisabled: boolean;
	remove: (item: AdsFileItem) => void;
	retry: (item: AdsFileItem) => void;
}

/** État d'un fichier, en toutes lettres. */
export function describeStatus(localize: AdsLocalizeController, item: AdsFileItem): string {
	const status = statusOf(item);
	if (status === "failed" && "error" in item && item.error) return item.error;
	switch (status) {
		case "pending":
			return localize.adsTerm("filePending");
		case "uploading":
			return localize.adsTerm("fileUploading");
		case "uploaded":
			return localize.adsTerm("fileUploaded");
		case "failed":
			return localize.adsTerm("fileFailed");
	}
}

/** Un fichier de la liste : nom, taille, état et actions. */
export function renderFile(item: AdsFileItem, actions: FileActions): TemplateResult {
	const { localize } = actions;
	const status = statusOf(item);
	return html`<li class="file">
		<wa-icon library="system" name="file" variant="solid"></wa-icon>
		<div class="description">
			${renderName(item, localize)}
			${typeof item.size === "number" ? html`<span class="size">${formatFileSize(localize, item.size)}</span>` : nothing}
			<span class="status ${status}">${describeStatus(localize, item)}</span>
			${status === "uploading" ? renderProgress(item, localize) : nothing}
		</div>
		<div class="actions">
			${status === "failed" ? renderRetry(item, actions) : nothing}${renderRemove(item, actions)}
		</div>
	</li>`;
}

function renderName(item: AdsFileItem, localize: AdsLocalizeController) {
	const url = downloadUrl(item);
	if (!url) return html`<span class="name">${readableName(item.name)}</span>`;
	return html`<a
		class="name"
		href=${url}
		download=${readableName(item.name)}
		rel="noopener noreferrer"
		aria-label=${localize.adsTerm("downloadFile", readableName(item.name))}
		>${readableName(item.name)}</a
	>`;
}

function renderProgress(item: AdsFileItem, localize: AdsLocalizeController) {
	const progress = "progress" in item ? (item.progress ?? undefined) : undefined;
	return html`<ads-progress-bar
		lang=${localize.lang()}
		label=${readableName(item.name)}
		.value=${progress ?? 0}
		?indeterminate=${progress === undefined}
	></ads-progress-bar>`;
}

function renderRetry(item: AdsFileItem, { localize, isDisabled, retry }: FileActions) {
	return html`<button
		type="button"
		class="retry"
		?disabled=${isDisabled}
		aria-label="${localize.adsTerm("retry")} ${readableName(item.name)}"
		@click=${() => {
			retry(item);
		}}
	>
		${localize.adsTerm("retry")}
	</button>`;
}

function renderRemove(item: AdsFileItem, { localize, isDisabled, remove }: FileActions) {
	return html`<wa-button
		appearance="plain"
		?disabled=${isDisabled}
		@click=${() => {
			remove(item);
		}}
		><wa-icon
			library="system"
			name="xmark"
			variant="solid"
			label=${localize.adsTerm("removeOption", readableName(item.name))}
		></wa-icon
	></wa-button>`;
}
