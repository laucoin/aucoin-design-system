import "@awesome.me/webawesome/dist/components/button/button.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./toast.js";
import type { AdsToast } from "./toast.js";

function notify(event: Event): void {
	const item = document.createElement("ads-toast-item");
	item.variant = "success";
	item.title = "Devis envoyé";
	item.textContent = "Le devis est parti chez Mme Durand.";
	(event.target as HTMLElement).parentElement?.querySelector("ads-toast")?.append(item);
}

const meta: Meta<AdsToast> = {
	title: "Composants/ads-toast",
	component: "ads-toast",
	args: { placement: "bottom-end" },
	argTypes: {
		placement: {
			control: "select",
			options: ["top-start", "top-center", "top-end", "bottom-start", "bottom-center", "bottom-end"],
		},
	},
	render: (args) =>
		html`<div>
			<wa-button @click=${notify}>Envoyer le devis</wa-button>
			<ads-toast placement=${args.placement}></ads-toast>
		</div>`,
};

export default meta;

export const Playground: StoryObj<AdsToast> = {};
