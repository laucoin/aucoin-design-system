import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { styleMap } from "lit/directives/style-map.js";

import "../carousel-item/carousel-item.js";
import "./carousel.js";
import type { AdsCarousel } from "./carousel.js";

type CarouselArguments = AdsCarousel & { count: number; aspectRatio: string };

const meta: Meta<CarouselArguments> = {
	title: "Composants/ads-carousel",
	component: "ads-carousel",
	args: {
		label: "Photos du chantier",
		navigation: true,
		pagination: true,
		loop: false,
		autoplay: false,
		autoplayInterval: 5000,
		slidesPerPage: 1,
		lang: "",
		count: 4,
		aspectRatio: "",
	},
	argTypes: {
		label: { control: "text" },
		navigation: { control: "boolean" },
		pagination: { control: "boolean" },
		loop: { control: "boolean" },
		autoplay: { control: "boolean" },
		autoplayInterval: { control: "number" },
		slidesPerPage: { control: { type: "number", min: 1 } },
		lang: { control: "select", options: ["", "fr", "en"] },
		count: { control: { type: "number", min: 1 }, description: "Nombre de vues", table: { category: "slots" } },
		aspectRatio: {
			control: "text",
			name: "--ads-carousel-aspect-ratio",
			description: "Proportions minimales d'une vue, largeur sur hauteur.",
			table: { category: "css custom properties" },
		},
	},
	render: (args) =>
		html`<ads-carousel
			label=${args.label}
			?navigation=${args.navigation}
			?pagination=${args.pagination}
			?loop=${args.loop}
			?autoplay=${args.autoplay}
			autoplay-interval=${args.autoplayInterval}
			slides-per-page=${args.slidesPerPage}
			lang=${args.lang}
			style=${styleMap({ "--ads-carousel-aspect-ratio": args.aspectRatio || null })}
		>
			${Array.from(
				{ length: args.count },
				(_, index) => html`<ads-carousel-item><p>Photo ${index + 1}</p></ads-carousel-item>`,
			)}
		</ads-carousel>`,
};

export default meta;

export const Playground: StoryObj<CarouselArguments> = {};
