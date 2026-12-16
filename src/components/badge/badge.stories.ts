import "@awesome.me/webawesome/dist/components/icon/icon.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./badge.js";
import type { AdsBadge } from "./badge.js";

type BadgeArguments = AdsBadge & { text: string; startIcon: string; endIcon: string };

const meta: Meta<BadgeArguments> = {
	title: "Composants/ads-badge",
	component: "ads-badge",
	args: { text: "En retard", startIcon: "", endIcon: "", variant: "danger", appearance: "soft" },
	argTypes: {
		text: { control: "text", description: "Slot par défaut : texte court", table: { category: "slots" } },
		startIcon: { control: "text", description: "Slot `start` : nom d'une icône", table: { category: "slots" } },
		endIcon: { control: "text", description: "Slot `end` : nom d'une icône", table: { category: "slots" } },
		variant: { control: "select", options: ["neutral", "brand", "success", "warning", "danger"] },
		appearance: { control: "inline-radio", options: ["solid", "soft", "outlined"] },
	},
	render: (args) =>
		html`<ads-badge variant=${args.variant} appearance=${args.appearance}
			>${args.startIcon ? html`<wa-icon slot="start" name=${args.startIcon}></wa-icon>` : ""}${args.text}${
				args.endIcon ? html`<wa-icon slot="end" name=${args.endIcon}></wa-icon>` : ""
			}</ads-badge
		>`,
};

export default meta;

export const Playground: StoryObj<BadgeArguments> = {};
