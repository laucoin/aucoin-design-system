import type { Preview } from "@storybook/web-components-vite";

import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "./preview.css";

const preview: Preview = {
	parameters: {
		backgrounds: { disabled: true },
		docs: { toc: true },
	},
	tags: ["autodocs"],
};

export default preview;
