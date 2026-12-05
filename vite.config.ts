import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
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
