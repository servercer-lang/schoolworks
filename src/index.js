import { createServer } from "node:http";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { hostname } from "node:os";
import { server as wisp, logging } from "@mercuryworkshop/wisp-js/server";
import Fastify from "fastify";
import fastifyStatic from "@fastify/static";

const require = createRequire(import.meta.url);
const distOf = (pkg) => join(dirname(require.resolve(`${pkg}/package.json`)), "dist");

const publicPath = fileURLToPath(new URL("../public/", import.meta.url));
const scramjetDist = distOf("@mercuryworkshop/scramjet");
const controllerDist = distOf("@mercuryworkshop/scramjet-controller");
const utilsDist = distOf("@mercuryworkshop/scramjet-utils");
const libcurlDist = distOf("@mercuryworkshop/libcurl-transport");

logging.set_level(logging.NONE);
Object.assign(wisp.options, {
  allow_udp_streams: false,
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