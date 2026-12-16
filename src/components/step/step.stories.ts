import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html, nothing } from "lit";

import "../stepper/stepper.js";
import type { AdsStep } from "./step.js";

type StepArguments = AdsStep & { content: string; description: string; icon: string };

const meta: Meta<StepArguments> = {
	title: "Composants/ads-step",
	component: "ads-step",
	args: {
		content: "Travaux",
		name: "travaux",
		completed: false,
		loading: false,
		disabled: false,
		variant: "brand",
		description: "Charpente et couverture",
		icon: "",
	},
	argTypes: {
		content: { control: "text", description: "Slot par défaut : titre", table: { category: "slots" } },
		name: { control: "text" },
		completed: { control: "boolean" },
		loading: { control: "boolean" },
		disabled: { control: "boolean" },
		variant: { control: "select", options: ["brand", "danger"] },
		description: { control: "text", description: "Slot description", table: { category: "slots" } },
		icon: {
			control: "select",
			options: ["", "hammer", "camera", "file"],
			description: "Slot icon",
			table: { category: "slots" },
		},
	},
	render: (args) =>
		html`<ads-stepper label="Demande de devis" active="travaux">
			<ads-step name="client" completed>Client</ads-step>
			<ads-step
				name=${args.name}
				?completed=${args.completed}
				?loading=${args.loading}
				?disabled=${args.disabled}
				variant=${args.variant}
				>${args.icon ? html`<wa-icon slot="icon" name=${args.icon}></wa-icon>` : nothing}${args.content}${args.description ? html`<span slot="description">${args.description}</span>` : nothing}</ads-step
			>
			<ads-step name="envoi">Envoi</ads-step>
		</ads-stepper>`,
};

export default meta;

export const Playground: StoryObj<StepArguments> = {};
