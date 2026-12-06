// Playground: only used by `npm run dev`. Not part of the published package.
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "../styles.css";
import { Button, Typography, token } from "../index";

type Theme = "system" | "light" | "dark";
const next: Record<Theme, Theme> = {
  system: "light",
  light: "dark",
  dark: "system",
};

function Playground() {
  const [theme, setTheme] = useState<Theme>("system");

  function switchTheme() {
    const newTheme = next[theme];
    setTheme(newTheme);
    // "system" removes data-theme, so the page follows the computer's setting again.
    if (newTheme === "system")
      document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", newTheme);
  }

  return (
    <main
      style={{
        padding: token("semanticSpace.pagePadding.default"),
        display: "grid",
        gap: token("semanticGap.spacious"),
        alignContent: "start",
        maxWidth: 560,
        minHeight: "100vh",
        minWidth: "100vw",
        boxSizing: "border-box",
        background: token("semanticColor.bg.default"),
      }}
    >
      <Typography variant="heading1" as="h1" color="emphasis">
        Noonstone UI playground
      </Typography>

      <Typography>
        Body text. Change a value in tokens/*.json, restart dev, and watch this
        page update.
      </Typography>
      <Typography variant="body" as="p" color="subtle">
        Body text subtle. Change a value in tokens/*.json, restart dev, and
        watch this page update.
      </Typography>
      <Typography variant="label" as="p" color="success">
        successful
      </Typography>

      <div style={{ display: "flex", gap: token("semanticGap.default") }}>
        <Button variant="emphasis">Emphasis</Button>
        <Button variant="subtle">Subtle</Button>
        <Button variant="neutral">Neutral</Button>
        <Button disabled>Disabled</Button>
      </div>

      <div>
        <Button variant="subtle" onClick={switchTheme}>
          Theme: {theme}
        </Button>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
);
