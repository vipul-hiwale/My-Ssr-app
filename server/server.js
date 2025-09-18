// server/server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === "production";
const port = process.env.PORT || 3000;

async function createServer() {
  const app = express();

  if (!isProduction) {
    // Dev: use Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: "ssr" }
    });
    app.use(vite.middlewares);

    app.use("*", async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(
          path.resolve(__dirname, "../index.html"),
          "utf-8"
        );
        template = await vite.transformIndexHtml(url, template);
        const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");
        const appHtml = await render(url);
        const html = template.replace(`<!--app-html-->`, appHtml);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    // Prod: serve prebuilt files
    app.use(express.static(path.resolve(__dirname, "../dist/client")));

    app.use("*", async (req, res) => {
      const url = req.originalUrl;
      const template = fs.readFileSync(
        path.resolve(__dirname, "../dist/client/index.html"),
        "utf-8"
      );
      const { render } = await import("../dist/server/entry-server.js");
      const appHtml = await render(url);
      const html = template.replace(`<!--app-html-->`, appHtml);
      res.status(200).set({ "Content-Type": "text/html" }).end(html);
    });
  }

  return app;
}

// ✅ Export handler for Vercel serverless
const appPromise = createServer();
export default async function handler(req, res) {
  const app = await appPromise;
  app(req, res);
}

// ✅ Also allow local dev (`npm run dev`)
if (process.env.VERCEL !== "1") {
  appPromise.then((app) => {
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  });
}
