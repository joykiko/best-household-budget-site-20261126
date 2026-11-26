// LedgerHome local preview server (Node 22, standard library only).
// Serves app/ at http://localhost:8080 so the site can be opened and
// screenshotted exactly as a visitor would see it; --port picks another
// port. Paths that escape app/ are refused. Development use only.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = resolve(fileURLToPath(new URL("./app", import.meta.url)));
const argv = process.argv.slice(2);
const portAt = argv.indexOf("--port");
const wanted = portAt === -1 ? 8080 : Number(argv[portAt + 1]);
const listenPort = Number.isInteger(wanted) && wanted > 0 && wanted < 65536 ? wanted : 8080;

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

createServer((req, res) => {
  let pathPart: string;
  try {
    pathPart = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
  } catch {
    res.writeHead(400).end("bad request");
    return;
  }
  if (pathPart.endsWith("/")) pathPart += "index.html";
  const filePath = resolve(join(appRoot, normalize(pathPart)));
  if (filePath !== appRoot && !filePath.startsWith(appRoot + sep)) {
    res.writeHead(403).end("forbidden");
    return;
  }
  let length: number;
  try {
    const info = statSync(filePath);
    if (!info.isFile()) throw new Error("directory");
    length = info.size;
  } catch {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, {
    "content-type": TYPES[extname(filePath).toLowerCase()] ?? "application/octet-stream",
    "content-length": length,
    "cache-control": "no-store",
  });
  createReadStream(filePath).pipe(res);
}).listen(listenPort, "127.0.0.1", () => {
  console.log("LedgerHome app/ serving at http://localhost:" + listenPort);
});
