
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Configuration Nitro pour le déploiement sur Vercel
  nitro: {
    preset: "vercel",
  },

  // Configuration du serveur TanStack Start
  tanstackStart: {
    server: {
      entry: "server",
    },
  },
});
