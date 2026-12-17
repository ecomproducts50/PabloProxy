import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import express from "express";
import wisp from "wisp-server-node";
import { uvPath } from "@titaniumnetwork-dev/ultraviolet";
import { epoxyPath } from "@mercuryworkshop/epoxy-transport";
import { baremuxPath } from "@mercuryworkshop/bare-mux/node";

const publicPath = join(fileURLToPath(new URL(".", import.meta.url)), "public");
const app = express();

// Our files first, so public/uv/uv.config.js and public/uv/sw.js override Ultraviolet's defaults.
app.use(express.static(publicPath));
app.use("/uv/", express.static(uvPath));
app.use("/epoxy/", express.static(epoxyPath));
app.use("/baremux/", express.static(baremuxPath));

app.use((req, res) => res.status(404).sendFile(join(publicPath, "index.html")));

const server = createServer(app);

// Wisp tunnel used by Epoxy for proxied traffic.
server.on("upgrade", (req, socket, head) => {
  if (req.url && req.url.endsWith("/wisp/")) wisp.routeRequest(req, socket, head);
  else socket.destroy();
});

const port = Number(process.env.PORT) || 8080;
server.listen({ port, host: "0.0.0.0" }, () => console.log("Pablo Prox listening on port " + port));

const stop = () => { server.close(); process.exit(0); };
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
