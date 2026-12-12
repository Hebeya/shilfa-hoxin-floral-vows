import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },

  vite: {
    server: {
      allowedHosts: [
        "shilfa-adv-hoxin-wedding-invitation.onrender.com",
      ],
    },
  },
});