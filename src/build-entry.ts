// Vite's entry point for the build. It pulls in the stylesheet (so Vite emits dist/styles.css)
// and re-exports the public API. Kept separate so the generated .d.ts files never mention CSS.
import "./styles.css";
export * from "./index";
