// A living color reference: every semantic color, read straight from the generated token list.
import preview from "../../.storybook/preview";
import { tokens, type TokenName } from "../tokens/tokens";

const semanticColors = (Object.keys(tokens) as TokenName[]).filter((name) =>
  name.startsWith("semanticColor."),
);

function Swatches() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
      {semanticColors.map((name) => (
        <div key={name} style={{ fontFamily: "var(--noon-semanticTypography-body-fontFamily)", fontSize: 12 }}>
          <div
            style={{
              height: 56,
              borderRadius: "var(--noon-radius-sm)",
              background: tokens[name],
              border: "1px solid var(--noon-color-iron-300)",
            }}
          />
          <div style={{ marginTop: 6, color: "var(--noon-semanticColor-text-default)" }}>
            {name.replace("semanticColor.", "")}
          </div>
        </div>
      ))}
    </div>
  );
}

const meta = preview.meta({
  title: "Foundations/Colors",
  component: Swatches,
  tags: ["!autodocs"],
});

export const SemanticColors = meta.story({});