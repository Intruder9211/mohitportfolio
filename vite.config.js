import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          threeVendor: ["three", "@react-three/fiber", "@react-three/drei", "maath"],
          motionVendor: ["motion"],
          reactVendor: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
});
