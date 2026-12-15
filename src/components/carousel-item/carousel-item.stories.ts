import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "../carousel/carousel.js";
import "./carousel-item.js";
import type { AdsCarouselItem } from "./carousel-item.js";

type CarouselItemArguments = AdsCarouselItem & { content: string };

const meta: Meta<CarouselItemArguments> = {
	title: "Composants/ads-carousel-item",
	component: "ads-carousel-item",
	args: { content: "Cuisine, avant les travaux" },
	argTypes: { content: { control: "text", description: "Slot par défaut", table: { category: "slots" } } },
	render: (args) =>
		html`<ads-carousel label="Photos du chantier" navigation>
			<ads-carousel-item><p>${args.content}</p></ads-carousel-item>
			<ads-carousel-item><p>Cuisine, après les travaux</p></ads-carousel-item>
		</ads-carousel>`,
};

export default meta;

export const Playground: StoryObj<CarouselItemArguments> = {};
