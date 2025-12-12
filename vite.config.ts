import { defineConfig } from "vite";
import { resolve } from "path";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    /* Use dts to export the types */
    dts({ include: ["lib"] }),
  ],
  resolve: {
    alias: {
      "your-library-name": resolve(__dirname, "./lib/main.ts"),
    },
  },
  build: {
    lib: {
      /* This is the library entry-point */
      entry: resolve(__dirname, "lib/main.ts"),
      name: "SelectComponent",
      formats: ["es"],
      fileName: "your-library-name",
    },
    rollupOptions: {
      // Esternalizza le dipendenze che non dovrebbero essere bundle nella libreria
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        // Fornisci variabili globali da usare nel build UMD
        // per dipendenze esternalizzate
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
