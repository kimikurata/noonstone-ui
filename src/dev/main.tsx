// Playground: only used by `npm run dev`. Not part of the published package.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles.css";
import { Button, Typography } from "../index";

function Playground() {
  return (
    <main style={{ padding: 40, display: "grid", gap: 24, maxWidth: 560 }}>
      <Typography variant="heading" as="h1">
        Noonstone UI playground
      </Typography>
      <Typography>
        Body text. Change a value in tokens/*.json, restart dev, and watch this
        page update.
      </Typography>
      <div style={{ display: "flex", gap: 12 }}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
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
