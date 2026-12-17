import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Served from https://zakattak0.github.io/Zach_Portfolio/
  base: "/Zach_Portfolio/",
  plugins: [tailwindcss()],
});
