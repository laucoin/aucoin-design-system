import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../icon/icon.js";
import "./avatar.js";
import type { AdsAvatar } from "./avatar.js";

type AvatarArguments = AdsAvatar & { icon: string };

const meta: Meta<AvatarArguments> = {
	title: "Composants/ads-avatar",
	component: "ads-avatar",
	args: {
		icon: "",
		image: "",
		initials: "CM",
		label: "Camille Martin",
		shape: "circle",
		size: "medium",
		loading: "eager",
	},
	argTypes: {
		image: { control: "text" },
		initials: { control: "text" },
		label: { control: "text" },
		shape: { control: "inline-radio", options: ["circle", "rounded"] },
		size: { control: "inline-radio", options: ["small", "medium", "large"] },
		loading: { control: "inline-radio", options: ["eager", "lazy"] },
		icon: { control: "text", description: "Slot `icon` : nom d'une icône", table: { category: "slots" } },
	},
	render: (args) =>
		html`<ads-avatar
			image=${args.image}
			initials=${args.initials}
			label=${args.label}
			shape=${args.shape}
			size=${args.size}
			loading=${args.loading}
			>${args.icon ? html`<ads-icon slot="icon" name=${args.icon}></ads-icon>` : ""}</ads-avatar
		>`,
};

export default meta;

export const Playground: StoryObj<AvatarArguments> = {};
