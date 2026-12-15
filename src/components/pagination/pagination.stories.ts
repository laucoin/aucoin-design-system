import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";

import "./pagination.js";
import type { AdsPagination } from "./pagination.js";

const meta: Meta<AdsPagination> = {
	title: "Composants/ads-pagination",
	component: "ads-pagination",
	args: {
		total: 95,
		page: 1,
		pageSize: 10,
		siblingCount: 2,
		withEdges: false,
		withSummary: false,
		hideSinglePage: false,
		label: "",
		disabled: false,
		lang: "",
	},
	argTypes: {
		total: { control: { type: "number", min: 0 } },
		page: { control: { type: "number", min: 1 } },
		pageSize: { control: { type: "number", min: 1 } },
		siblingCount: { control: { type: "number", min: 0 } },
		withEdges: { control: "boolean" },
		withSummary: { control: "boolean" },
		hideSinglePage: { control: "boolean" },
		label: { control: "text" },
		disabled: { control: "boolean" },
		lang: { control: "select", options: ["", "fr", "en"] },
	},
	render: (args) =>
		html`<ads-pagination
			total=${args.total}
			page=${args.page}
			page-size=${args.pageSize}
			sibling-count=${args.siblingCount}
			?with-edges=${args.withEdges}
			?with-summary=${args.withSummary}
			?hide-single-page=${args.hideSinglePage}
			label=${args.label}
			?disabled=${args.disabled}
			lang=${args.lang}
		></ads-pagination>`,
};

export default meta;

export const Playground: StoryObj<AdsPagination> = {};
