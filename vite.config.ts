import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createPlanResponse } from "./src/lib/plan-endpoint";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "local-plan-api",
      configureServer(server) {
        server.middlewares.use("/api/generate-plan", (req, res, next) => {
          if (req.method !== "POST") {
            const result = createPlanResponse(req.method, undefined);
            res.statusCode = result.status;
            res.setHeader("Allow", "POST");
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(result.body));
            return;
          }

          let body = "";
          let tooLarge = false;
          req.on("data", (chunk: Buffer) => {
            if (tooLarge) return;
            body += chunk.toString();
            if (body.length > 10_000) {
              tooLarge = true;
              res.statusCode = 413;
              res.end();
              req.resume();
            }
          });
          req.on("end", () => {
            if (tooLarge) return;
            let payload: unknown;
            try {
              payload = JSON.parse(body);
            } catch {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "Richiesta non valida." }));
              return;
            }
            const result = createPlanResponse(req.method, payload);
            res.statusCode = result.status;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(result.body));
          });
          req.on("error", next);
        });
      },
    },
  ],
});
