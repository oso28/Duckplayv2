import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { createBareServer } from "@nebula-services/bare-server-node";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer();
const bareServer = createBareServer("/fq/");

const PORT = process.env.PORT || 3000;

// Estado del servidor
app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    service: "Duckplay",
    proxy: "Ultraviolet + Bare Server",
    bare: "/fq/",
    ultraviolet: "/a/"
  });
});

// Página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Archivos de Ultraviolet
app.use(
  "/assets",
  express.static(path.join(__dirname, "assets"), {
    fallthrough: false,
    dotfiles: "deny"
  })
);

// Respuesta para rutas inexistentes
app.use((req, res) => {
  res.status(404).send("Página no encontrada");
});

// Errores
app.use((err, req, res, next) => {
  console.error("Error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).send("Error interno del servidor");
});

// Bare Server: solicitudes normales y WebSocket
server.on("request", (req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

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
