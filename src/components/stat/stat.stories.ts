import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "../icon/icon.js";
import "./stat.js";
import type { AdsStat } from "./stat.js";

type StatArguments = AdsStat & { titleSlot: string; valueSlot: string; hintSlot: string; visual: string };

const meta: Meta<StatArguments> = {
	title: "Composants/ads-stat",
	component: "ads-stat",
	args: {
		title: "Factures payées",
		value: "12",
		unit: "",
		trend: "up",
		delta: "8 %",
		hint: "depuis le mois dernier",
		loading: false,
		lang: "",
		titleSlot: "",
		valueSlot: "",
		hintSlot: "",
		visual: "",
	},
	argTypes: {
		title: { control: "text" },
		value: { control: "text" },
		unit: { control: "text" },
		trend: { control: "inline-radio", options: [undefined, "up", "down", "flat"] },
		delta: { control: "text" },
		hint: { control: "text" },
		variant: { control: "select", options: [undefined, "neutral", "brand", "success", "warning", "danger"] },
		loading: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
		titleSlot: { control: "text", description: "Slot `title`", table: { category: "slots" } },
		valueSlot: { control: "text", description: "Slot par défaut : valeur", table: { category: "slots" } },
		hintSlot: { control: "text", description: "Slot `hint`", table: { category: "slots" } },
		visual: { control: "text", description: "Slot `visual` : nom d'une icône", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-stat
			title=${args.title}
			value=${ifDefined(args.value)}
			unit=${args.unit}
			trend=${ifDefined(args.trend)}
			delta=${args.delta}
			hint=${args.hint}
			variant=${ifDefined(args.variant)}
			?loading=${args.loading}
			lang=${args.lang}
			style="max-width: 20rem"
			>${args.titleSlot ? html`<span slot="title">${args.titleSlot}</span>` : ""}${args.valueSlot}${
				args.hintSlot ? html`<span slot="hint">${args.hintSlot}</span>` : ""
			}${args.visual ? html`<ads-icon slot="visual" name=${args.visual}></ads-icon>` : ""}</ads-stat
		>`,
};

export default meta;

export const Playground: StoryObj<StatArguments> = {};
