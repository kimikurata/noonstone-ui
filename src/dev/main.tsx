// Playground: only used by `npm run dev`. Not part of the published package.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles.css";
import { Button, Typography } from "../index";

function Playground() {
  return (
    <main
      style={{
        padding: 40,
        display: "grid",
        gap: "var(--noon-semanticGap-spacious)",
        maxWidth: 560,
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

      <div style={{ display: "flex", gap: "var(--noon-semanticGap-default)" }}>
        <Button variant="emphasis">Emphasis</Button>
        <Button variant="subtle">Subtle</Button>
        <Button variant="neutral">Neutral</Button>
        <Button disabled>Disabled</Button>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
);
