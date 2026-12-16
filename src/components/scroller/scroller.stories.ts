import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { styleMap } from "lit/directives/style-map.js";

import "./scroller.js";
import type { AdsScroller } from "./scroller.js";

const months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre"];

const meta: Meta<AdsScroller> = {
	title: "Composants/ads-scroller",
	component: "ads-scroller",
	args: {
		label: "Dépenses par mois",
		orientation: "horizontal",
		withoutScrollbar: false,
		withoutShadow: false,
		lang: "",
	},
	argTypes: {
		label: { control: "text" },
		orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
		withoutScrollbar: { control: "boolean" },
		withoutShadow: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) => {
		const isVertical = args.orientation === "vertical";
		return html`<ads-scroller
			style=${styleMap(isVertical ? { blockSize: "8rem" } : { maxInlineSize: "24rem" })}
			label=${args.label}
			orientation=${args.orientation}
			?without-scrollbar=${args.withoutScrollbar}
			?without-shadow=${args.withoutShadow}
			lang=${args.lang}
		>
			<div style=${styleMap({ display: "flex", flexDirection: isVertical ? "column" : "row", gap: "1rem" })}>
				${months.map((month) => html`<span>${month}</span>`)}
			</div>
		</ads-scroller>`;
	},
};

export default meta;

export const Playground: StoryObj<AdsScroller> = {};
