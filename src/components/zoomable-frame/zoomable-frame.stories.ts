import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./zoomable-frame.js";
import type { AdsZoomableFrame } from "./zoomable-frame.js";

const sample = `<!doctype html><html lang="fr"><title>Devis n° 12</title><h1>Devis n° 12</h1><p>Peinture de la façade : 1 200 €</p>`;

/** Un champ vidé dans Storybook retire l'attribut. */
function ifGiven(value: string | undefined): unknown {
	return ifDefined(value === "" ? undefined : value);
}

const meta: Meta<AdsZoomableFrame> = {
	title: "Composants/ads-zoomable-frame",
	component: "ads-zoomable-frame",
	args: {
		src: "",
		srcdoc: sample,
		label: "Devis n° 12",
		sandbox: "",
		allow: "",
		referrerpolicy: "no-referrer",
		zoom: 1,
		zoomLevels: "25% 50% 75% 100% 125% 150% 175% 200%",
		withoutControls: false,
		withoutInteraction: false,
		loading: "eager",
		lang: "",
	},
	argTypes: {
		src: { control: "text" },
		srcdoc: { control: "text" },
		label: { control: "text" },
		sandbox: { control: "text" },
		allow: { control: "text" },
		referrerpolicy: { control: "text" },
		zoom: { control: { type: "number", min: 0.25, max: 2, step: 0.25 } },
		zoomLevels: { control: "text" },
		withoutControls: { control: "boolean" },
		withoutInteraction: { control: "boolean" },
		loading: { control: "inline-radio", options: ["eager", "lazy"] },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-zoomable-frame
			src=${ifGiven(args.src)}
			srcdoc=${ifGiven(args.srcdoc)}
			label=${args.label}
			sandbox=${args.sandbox}
			allow=${ifGiven(args.allow)}
			referrerpolicy=${args.referrerpolicy}
			zoom=${args.zoom}
			zoom-levels=${args.zoomLevels}
			?without-controls=${args.withoutControls}
			?without-interaction=${args.withoutInteraction}
			loading=${args.loading}
			lang=${args.lang}
		></ads-zoomable-frame>`,
};

export default meta;

export const Playground: StoryObj<AdsZoomableFrame> = {};
