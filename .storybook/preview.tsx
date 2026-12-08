// Settings for every story: the library's CSS, the theme toolbar, and the addons.
import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonThemes, { withThemeByDataAttribute } from "@storybook/addon-themes";
import "../src/styles.css";

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  // Every component gets a Docs page, built from its stories and its TypeScript props.
  tags: ["autodocs"],
  decorators: [
    // Paint the story area with the page background token, so dark mode looks like a real page.
    (Story) => (
      <div
        style={{
          background: "var(--noon-semanticColor-bg-default)",
          padding: "var(--noon-semanticSpace-pagePadding-default)",
        }}
      >
        <Story />
      </div>
    ),
    // The theme toolbar: sets data-theme on <html>, exactly like an app would.
    withThemeByDataAttribute({
      themes: { Light: "light", Dark: "dark" },
      defaultTheme: "Light",
      attributeName: "data-theme",
    }),
  ],
  parameters: {
    layout: "fullscreen",
  },
});