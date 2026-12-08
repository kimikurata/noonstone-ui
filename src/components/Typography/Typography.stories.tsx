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