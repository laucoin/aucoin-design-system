import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../option/option.js";
import "./select.js";
import type { AdsSelect } from "./select.js";

type SelectArguments = AdsSelect & { start: string; end: string };

const meta: Meta<SelectArguments> = {
	title: "Composants/ads-select",
	component: "ads-select",
	args: {
		label: "Métier",
		hint: "Celui de votre activité principale",
		error: "",
		name: "metier",
		value: null,
		required: true,
		disabled: false,
		readonly: false,
		size: "medium",
		multiple: false,
		maxOptionsVisible: 3,
		placeholder: "Choisir un métier",
		withClear: false,
		open: false,
		withoutLabel: false,
		withSearch: false,
		searchLabel: "",
		withoutFilter: false,
		loading: false,
		loadError: "",
		lang: "",
		start: "",
		end: "",
	},
	argTypes: {
		label: { control: "text" },
		hint: { control: "text" },
		error: { control: "text" },
		name: { control: "text" },
		value: { control: "select", options: [null, "charpente", "electricite", "maconnerie", "plomberie"] },
		required: { control: "boolean" },
		disabled: { control: "boolean" },
		readonly: { control: "boolean" },
		size: { control: "select", options: ["small", "medium", "large"] },
		multiple: { control: "boolean" },
		maxOptionsVisible: { control: "number" },
		placeholder: { control: "text" },
		withClear: { control: "boolean" },
		open: { control: "boolean" },
		withoutLabel: { control: "boolean" },
		withSearch: { control: "boolean" },
		searchLabel: { control: "text" },
		withoutFilter: { control: "boolean" },
		loading: { control: "boolean" },
		loadError: { control: "text" },
		lang: { control: "select", options: ["", "fr", "en"] },
		start: { control: "text", description: "Slot start", table: { category: "slots" } },
		end: { control: "text", description: "Slot end", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-select
			label=${args.label}
			hint=${args.hint}
			error=${args.error}
			name=${args.name ?? nothing}
			value=${args.value ?? nothing}
			?required=${args.required}
			?disabled=${args.disabled}
			?readonly=${args.readonly}
			size=${args.size}
			?multiple=${args.multiple}
			max-options-visible=${args.maxOptionsVisible}
			placeholder=${args.placeholder}
			?with-clear=${args.withClear}
			?open=${args.open}
			?without-label=${args.withoutLabel}
			?with-search=${args.withSearch}
			search-label=${args.searchLabel}
			?without-filter=${args.withoutFilter}
			?loading=${args.loading}
			load-error=${args.loadError}
			lang=${args.lang}
		>
			${args.start ? html`<span slot="start">${args.start}</span>` : nothing}
			${args.end ? html`<span slot="end">${args.end}</span>` : nothing}
			<ads-option value="charpente">Charpente</ads-option>
			<ads-option value="electricite">Électricité</ads-option>
			<ads-option value="maconnerie">Maçonnerie</ads-option>
			<ads-option value="plomberie">Plomberie</ads-option>
			<ads-option value="ramonage" disabled>Ramonage</ads-option>
		</ads-select>`,
};

export default meta;

export const Playground: StoryObj<SelectArguments> = {};
