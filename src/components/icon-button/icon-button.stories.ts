import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "../tooltip/tooltip.js";
import type { AdsTooltip } from "../tooltip/tooltip.js";
import "./icon-button.js";
import type { AdsIconButton } from "./icon-button.js";

type IconButtonArguments = AdsIconButton & {
	tooltip: string;
	tooltipPlacement: AdsTooltip["placement"];
	tooltipOpen: boolean;
	tooltipDisabled: boolean;
};

const meta: Meta<IconButtonArguments> = {
	title: "Composants/ads-icon-button",
	component: "ads-icon-button",
	args: {
		icon: "trash",
		iconVariant: "solid",
		label: "Supprimer",
		variant: "neutral",
		appearance: "text",
		size: "medium",
		type: "button",
		disabled: false,
		loading: false,
		name: "",
		value: "",
		href: "",
		target: "",
		rel: "",
		tooltip: "Définitif, sans corbeille",
		tooltipPlacement: "top",
		tooltipOpen: false,
		tooltipDisabled: false,
	},
	argTypes: {
		icon: { control: "text" },
		iconVariant: { name: "icon-variant", control: "inline-radio", options: ["solid", "regular"] },
		label: { control: "text" },
		variant: { control: "select", options: ["neutral", "brand", "success", "warning", "danger"] },
		appearance: { control: "inline-radio", options: ["solid", "outlined", "text"] },
		size: { control: "inline-radio", options: ["small", "medium", "large"] },
		type: { control: "inline-radio", options: ["button", "submit", "reset"] },
		target: { control: "select", options: ["", "_self", "_blank", "_parent", "_top"] },
		download: { control: "text" },
		lang: { control: "inline-radio", options: ["fr", "en"] },
		tooltip: { control: "text", description: "Texte de l'infobulle", table: { category: "ads-tooltip" } },
		tooltipPlacement: {
			name: "placement",
			control: "inline-radio",
			options: ["top", "right", "bottom", "left"],
			table: { category: "ads-tooltip" },
		},
		tooltipOpen: { name: "open", control: "boolean", table: { category: "ads-tooltip" } },
		tooltipDisabled: { name: "disabled", control: "boolean", table: { category: "ads-tooltip" } },
		"icon-variant": { table: { disable: true } },
	} as Meta<IconButtonArguments>["argTypes"] & object,
	parameters: { layout: "centered" },
	render: (args) =>
		html`<ads-icon-button
				id="delete"
				icon=${args.icon}
				icon-variant=${args.iconVariant}
				label=${args.label}
				variant=${args.variant}
				appearance=${args.appearance}
				size=${args.size}
				type=${args.type}
				?disabled=${args.disabled}
				?loading=${args.loading}
				name=${args.name}
				value=${args.value}
				href=${args.href}
				target=${args.target}
				rel=${args.rel}
				download=${ifDefined(args.download)}
				lang=${ifDefined(args.lang)}
			></ads-icon-button>
			<ads-tooltip
				for="delete"
				placement=${args.tooltipPlacement}
				?open=${args.tooltipOpen}
				?disabled=${args.tooltipDisabled}
				>${args.tooltip}</ads-tooltip
			>`,
};

export default meta;

export const Playground: StoryObj<IconButtonArguments> = {};
