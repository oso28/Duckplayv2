import http from "node:http";
import path from "node:path";
import express from "express";
import { bootstrap } from "@mercuryworkshop/proxy-bootstrap";

const { routeRequest, routeUpgrade } = await bootstrap();

const app = express();

app.use((req, res, next) => {
  if (routeRequest(req, res)) return;
  next();
});

app.get("/", (req, res) => {
  res.sendFile(path.join(process.cwd(), "index.html"));
});

app.use(express.static(process.cwd()));

const server = http.createServer(app);

server.on("upgrade", routeUpgrade);

const port = Number(process.env.PORT || 3030);

server.listen(port, "0.0.0.0", () => {
  console.log(`Duckplay is running on port ${port}`);
});
