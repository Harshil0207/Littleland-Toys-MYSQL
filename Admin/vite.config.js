import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    proxy: {
      "/api": {
        // target: "http://192.168.1.13:5344/", // backend port
        target: "http://localhost:5244/",
        // "http://localhost:5344/", // backend port
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
