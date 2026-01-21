import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": "/src/",
      "@assets": "/src/assets",
      "@atoms": "/src/atoms",
      "@components": "/src/components",
      "@graphql": "/src/graphql",
      "@hooks": "/src/hooks",
      "@pages": "/src/pages",
      "@services": "/src/services",
      "@utils": "/src/utils",
    },
  },
});
