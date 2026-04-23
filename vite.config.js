import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from "@originjs/vite-plugin-federation";

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [
    react(),
    federation({
      name: "reactMfe",
      filename: "remoteEntry.js",
      exposes: {
        "./App": "./src/main.jsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 4204,
    cors: true,
  },
  preview: {
    port: 4204,
    cors: true,
  },
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
    // assetsDir: "assets",
  },
})
