import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { hostname } from "node:os";
import { server as wisp, logging } from "@mercuryworkshop/wisp-js/server";
import Fastify from "fastify";
import fastifyStatic from "@fastify/static";

const distOf = (pkg) =>
  fileURLToPath(new URL(`../node_modules/${pkg}/dist/`, import.meta.url));

const publicPath = fileURLToPath(new URL("../public/", import.meta.url));
const scramjetDist = distOf("@mercuryworkshop/scramjet");
const controllerDist = distOf("@mercuryworkshop/scramjet-controller");
const utilsDist = distOf("@mercuryworkshop/scramjet-utils");
const libcurlDist = distOf("@mercuryworkshop/libcurl-transport");

logging.set_level(logging.NONE);
Object.assign(wisp.options, {
  allow_udp_streams: true,
  hostname_blacklist: [],
  dns_servers: ["1.1.1.1", "1.0.0.1"],
});

const fastify = Fastify({
  serverFactory: (handler) => {
    return createServer()
      .on("request", (req, res) => {
        res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
        res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
        if (req.url === "/sw.js") {
          res.setHeader("Cache-Control", "no-cache");
        }
        handler(req, res);
      })
      .on("upgrade", (req, socket, head) => {
        if (req.url.endsWith("/sync/")) {
          wisp.routeRequest(req, socket, head);
        } else {
          socket.end();
        }
      });
  },
});

// Aliased routes so filter-triggering filenames never appear in HTML or Network logs
fastify.get("/core/runtime.js", async (req, reply) => {
  const data = await readFile(join(scramjetDist, "scramjet.js"));
  return reply.type("application/javascript").send(data);
});

fastify.get("/core/runtime.wasm", async (req, reply) => {
  const data = await readFile(join(scramjetDist, "scramjet.wasm"));
  return reply.type("application/wasm").send(data);
});

fastify.get("/util/helpers.js", async (req, reply) => {
  const data = await readFile(join(utilsDist, "scramjet-utils.js"));
  return reply.type("application/javascript").send(data);
});

fastify.register(fastifyStatic, {
  root: publicPath,
  decorateReply: true,
});

fastify.register(fastifyStatic, {
  root: scramjetDist,
  prefix: "/core/",
  decorateReply: false,
});

fastify.register(fastifyStatic, {
  root: controllerDist,
  prefix: "/ctl/",
  decorateReply: false,
});

fastify.register(fastifyStatic, {
  root: utilsDist,
  prefix: "/util/",
  decorateReply: false,
});

fastify.register(fastifyStatic, {
  root: libcurlDist,
  prefix: "/net/",
  decorateReply: false,
});

fastify.setNotFoundHandler((req, reply) => {
  return reply.code(404).type("text/html").sendFile("index.html");
});

fastify.server.on("listening", () => {
  const address = fastify.server.address();
  console.log(`Server listening on http://${hostname()}:${address.port}`);
});

function shutdown() {
  fastify.close();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

const port = parseInt(process.env.PORT || "8080", 10);
fastify.listen({ port: Number.isNaN(port) ? 8080 : port, host: "0.0.0.0" });