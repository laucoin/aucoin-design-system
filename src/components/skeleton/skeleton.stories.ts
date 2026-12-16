import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./skeleton.js";
import type { AdsSkeleton } from "./skeleton.js";

const meta: Meta<AdsSkeleton> = {
	title: "Composants/ads-skeleton",
	component: "ads-skeleton",
	args: { shape: "text" },
	argTypes: { shape: { control: "inline-radio", options: ["text", "rectangle", "circle"] } },
	render: (args) => html`<ads-skeleton shape=${args.shape}></ads-skeleton>`,
};

export default meta;

export const Playground: StoryObj<AdsSkeleton> = {};
