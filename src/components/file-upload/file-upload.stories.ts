import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "./file-upload.js";
import type { AdsFileUpload } from "./file-upload.js";

type FileUploadArguments = AdsFileUpload & { labelSlot: string; hintSlot: string };

const meta: Meta<FileUploadArguments> = {
	title: "Composants/ads-file-upload",
	component: "ads-file-upload",
	args: {
		label: "Plans du chantier",
		hint: "PDF ou images, 5 Mo au plus par fichier",
		error: "",
		name: "plans",
		required: false,
		disabled: false,
		multiple: true,
		accept: ".pdf, image/*",
		maxSize: 5 * 1024 * 1024,
		maxFiles: 5,
		withoutLabel: false,
		lang: "",
		files: [
			new File(["Plan"], "plan-masse.pdf", { type: "application/pdf" }),
			{ name: "facade.jpg", size: 2_400_000, status: "uploading", progress: 40 },
			{ name: "devis.pdf", size: 180_000, href: "./devis.pdf" },
			{ name: "coupe.pdf", size: 900_000, status: "failed", error: "Connexion perdue pendant l'envoi" },
		],
		labelSlot: "",
		hintSlot: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		multiple: { control: "boolean" },
		accept: { control: "text" },
		maxSize: { control: "number" },
		maxFiles: { control: "number" },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		files: { control: "object" },
		labelSlot: { control: "text", description: "Slot label", table: { category: "slots" } },
		hintSlot: { control: "text", description: "Slot hint", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-file-upload
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			?required=${args.required}
			?disabled=${args.disabled}
			?multiple=${args.multiple}
			accept=${args.accept}
			max-size=${args.maxSize}
			max-files=${args.maxFiles}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
			.files=${args.files}
			>${args.labelSlot ? html`<span slot="label">${args.labelSlot}</span>` : nothing}${
				args.hintSlot ? html`<span slot="hint">${args.hintSlot}</span>` : nothing
			}</ads-file-upload
		>`,
};

export default meta;

export const Playground: StoryObj<FileUploadArguments> = {};
