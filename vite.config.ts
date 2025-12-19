import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/noma-spark-portfolio/",
  plugins: [react()]
});
