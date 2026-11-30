import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function chatApi() {
  return {
    name: "ganpat-goa-chat-api",
    async configureServer(server) {
      for (const path of [".env.local", ".env"]) {
        try {
          process.loadEnvFile(path);
        } catch (error) {
          if (error.code !== "ENOENT") throw error;
        }
      }

      const routes = new Map([
        ["/api/chat", (await import("./api/chat.js")).default],
        ["/api/health", (await import("./api/health.js")).default],
        ["/api/feedback", (await import("./api/feedback.js")).default],
      ]);
      server.middlewares.use((req, res, next) => {
        const route = routes.get(req.url.split("?")[0]);
        return route ? route(req, res) : next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), chatApi()],
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
});
