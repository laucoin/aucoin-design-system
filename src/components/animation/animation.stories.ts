import { animations } from "@awesome.me/webawesome/dist/components/animation/animations.js";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import "./animation.js";
import type { AdsAnimation } from "./animation.js";

const names = Object.keys(animations).filter((name) => name !== "easings");

const meta: Meta<AdsAnimation> = {
	title: "Composants/ads-animation",
	component: "ads-animation",
	args: { name: "bounce", play: false, delay: 0, iterations: 1, direction: "normal" },
	argTypes: {
		name: { control: "select", options: names },
		play: { control: "boolean" },
		duration: { control: "number" },
		easing: { control: "text" },
		delay: { control: "number" },
		iterations: { control: "number" },
		direction: { control: "select", options: ["normal", "reverse", "alternate", "alternate-reverse"] },
	},
	render: (args) =>
		html`<ads-animation
			name=${args.name}
			?play=${args.play}
			duration=${ifDefined(args.duration)}
			easing=${ifDefined(args.easing)}
			delay=${args.delay}
			iterations=${args.iterations}
			direction=${args.direction}
		>
			<p>Devis envoyé</p>
		</ads-animation>`,
};

export default meta;

export const Playground: StoryObj<AdsAnimation> = {};
