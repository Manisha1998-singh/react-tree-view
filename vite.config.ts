import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        {
          src: "src/assets/locales/en/translation.json",
          dest: "assets/locales/en",
        },
        {
          src: "src/assets/styles.css",
          dest: "assets",
        },
      ],
    }),
  ],
});
