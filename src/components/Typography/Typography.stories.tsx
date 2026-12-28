import preview from "../../../.storybook/preview";
import { Typography } from "./Typography";

const meta = preview.meta({
  title: "Components/Typography",
  component: Typography,
  args: { children: "The quick brown fox jumps over the lazy dog" },
});

export const Heading1 = meta.story({ args: { variant: "heading1" } });
export const Heading1Bold = meta.story({ args: { variant: "heading1Bold" } });
export const Body = meta.story({ args: { variant: "body" } });
export const Label = meta.story({ args: { variant: "label" } });

export const Colors = meta.story({
  render: (args) => (
    <>
      <Typography {...args} color="default">Default</Typography>
      <Typography {...args} color="subtle">Subtle</Typography>
      <Typography {...args} color="emphasis">Emphasis</Typography>
      <Typography {...args} color="success">Success</Typography>
    </>
  ),
});

export const Inverse = meta.story({
  args: { color: "inverse" },
  render: (args) => (
    <div
      style={{
        background: "var(--noon-semanticColor-interactiveBg-emphasis)",
        padding: "var(--noon-semanticSpace-container-spacious)",
        borderRadius: "var(--noon-radius-sm)",
      }}
    >
      <Typography {...args} />
    </div>
  ),
});

export const LabelColors = meta.story({
  name: "Label / All colors",
  args: { variant: "label" },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
      <Typography {...args} color="default">Default</Typography>
      <Typography {...args} color="subtle">Subtle</Typography>
      <Typography {...args} color="emphasis">Emphasis</Typography>
      <Typography {...args} color="success">Success</Typography>
      {/* Inverse text is meant for dark surfaces; text-default is its opposite in both modes. */}
      <div style={{ background: "var(--noon-semanticColor-text-default)", padding: "4px 8px" }}>
        <Typography {...args} color="inverse">Inverse</Typography>
      </div>
    </div>
  ),
});