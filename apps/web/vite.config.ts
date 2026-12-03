import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// base "./" : le build fonctionne aussi bien servi en site qu'ouvert dans Electron (file://).
export default defineConfig({ base: "./", plugins: [react()] });
