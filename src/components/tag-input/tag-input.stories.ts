import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../icon/icon.js";
import "./tag-input.js";
import type { AdsTagInput } from "./tag-input.js";

type TagInputArguments = Omit<AdsTagInput, "value"> & {
	value: string;
	labelSlot: string;
	hintSlot: string;
	start: string;
	end: string;
};

const iconOf = (slot: string, name: string) => (name ? html`<ads-icon slot=${slot} name=${name}></ads-icon>` : nothing);

const meta: Meta<TagInputArguments> = {
	title: "Composants/ads-tag-input",
	component: "ads-tag-input",
	args: {
		label: "Mots-clés",
		hint: "Séparés par une virgule ou Entrée",
		error: "",
		name: "mots-cles",
		value: "toiture,façade",
		required: false,
		disabled: false,
		readonly: false,
		size: "medium",
		withoutLabel: false,
		lang: "",
		placeholder: "Ajouter un mot-clé",
		delimiter: ",",
		maxTags: 5,
		minTags: 0,
		allowDuplicates: false,
		withClear: true,
		labelSlot: "",
		hintSlot: "",
		start: "",
		end: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "text" },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "select", options: ["small", "medium", "large"] },
		withoutLabel: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		placeholder: { control: "text" },
		delimiter: { control: "text" },
		maxTags: { control: "number" },
		minTags: { control: "number" },
		allowDuplicates: { control: "boolean" },
		withClear: { control: "boolean" },
		labelSlot: { control: "text", description: "Slot label", table: { category: "slots" } },
		hintSlot: { control: "text", description: "Slot hint", table: { category: "slots" } },
		start: { control: "text", description: "Slot start : nom d'icône", table: { category: "slots" } },
		end: { control: "text", description: "Slot end : nom d'icône", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-tag-input
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			?without-label=${args.withoutLabel}
			lang=${args.lang}
			placeholder=${args.placeholder}
			delimiter=${args.delimiter}
			max-tags=${args.maxTags ?? nothing}
			min-tags=${args.minTags ?? nothing}
			?allow-duplicates=${args.allowDuplicates}
			?with-clear=${args.withClear}
			>${args.labelSlot ? html`<span slot="label">${args.labelSlot}</span>` : nothing}${
				args.hintSlot ? html`<span slot="hint">${args.hintSlot}</span>` : nothing
			}${iconOf("start", args.start)}${iconOf("end", args.end)}</ads-tag-input
		>`,
};

export default meta;

export const Playground: StoryObj<TagInputArguments> = {};
