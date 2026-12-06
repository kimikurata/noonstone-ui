import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // Which browsers the library supports. These versions all understand light-dark(),
    // CSS nesting and @layer natively (all from 2024), so the build leaves them as written.
    cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"],
    // "Library mode": build a package for other apps, not a website.
    lib: {
      entry: "src/build-entry.ts",
      formats: ["es"],
      fileName: "index",
      cssFileName: "styles",
    },
    rollupOptions: {
      // Don't bundle React. The app that installs this library supplies its own copy.
      external: ["react", "react-dom", "react/jsx-runtime"],
    },
  },
});
