import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";

import { createBareServer } from "@nebula-services/bare-server-node";
import { baremuxPath } from "@mercuryworkshop/bare-mux/node";
import { epoxyPath } from "@mercuryworkshop/epoxy-transport";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer();
const bareServer = createBareServer("/fq/");

const PORT = process.env.PORT || 3000;

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    service: "Duckplay",
    proxy: "Ultraviolet + BareMux + EpoxyTransport",
    bare: "/fq/",
    ultraviolet: "/a/",
    baremux: "/baremux/",
    epoxy: "/epoxy/"
  });
});

// Página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// IMPORTANTE: publicar el Service Worker de la raíz
app.get("/sw.js", (req, res) => {
  res.sendFile(path.join(__dirname, "sw.js"));
});

// Archivos de Ultraviolet
app.use(
  "/assets",
  express.static(path.join(__dirname, "assets"), {
    fallthrough: false,
    dotfiles: "deny"
  })
);

// Archivos de BareMux
app.use(
  "/baremux",
  express.static(baremuxPath, {
    fallthrough: false
  })
);

// Archivos de EpoxyTransport
app.use(
  "/epoxy",
  express.static(epoxyPath, {
    fallthrough: false
  })
);

// Rutas inexistentes
app.use((req, res) => {
  res.status(404).send("Página no encontrada");
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error("Error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).send("Error interno del servidor");
});

// Bare Server: solicitudes HTTP
server.on("request", (req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

// Bare Server: WebSocket
server.on("upgrade", (req, socket, head) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeUpgrade(req, socket, head);
  } else {
    socket.end();
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Duckplay activo en el puerto ${PORT}`);
});
