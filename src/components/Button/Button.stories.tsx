import preview from "../../../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  args: { children: "Button" },
});

export const Emphasis = meta.story({ args: { variant: "emphasis" } });
export const Subtle = meta.story({ args: { variant: "subtle" } });
export const Neutral = meta.story({ args: { variant: "neutral" } });
export const Disabled = meta.story({ args: { disabled: true } });
export const LongLabel = meta.story({ args: { children: "Save changes and continue" } });