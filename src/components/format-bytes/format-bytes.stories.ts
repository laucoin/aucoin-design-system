import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./format-bytes.js";
import type { AdsFormatBytes } from "./format-bytes.js";

const meta: Meta<AdsFormatBytes> = {
	title: "Composants/ads-format-bytes",
	component: "ads-format-bytes",
	args: { value: 5_000_000, unit: "byte", display: "short", lang: "" },
	argTypes: {
		value: { control: "number" },
		unit: { control: "inline-radio", options: ["byte", "bit"] },
		display: { control: "inline-radio", options: ["short", "long"] },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`Taille du fichier :
			<ads-format-bytes
				value=${ifDefined(args.value)}
				unit=${args.unit}
				display=${args.display}
				lang=${args.lang}
			></ads-format-bytes>`,
};

export default meta;

export const Playground: StoryObj<AdsFormatBytes> = {};
