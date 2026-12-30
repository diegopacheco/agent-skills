import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { parseAmount } from "./money.mjs";
import { render } from "./page.mjs";
import { add, list, remove } from "./store.mjs";

const logo = readFileSync("public/logo.svg");

async function readForm(request) {
  let body = "";
  for await (const chunk of request) body += chunk;
  return new URLSearchParams(body);
}

async function handle(request, response) {
  if (request.method === "POST") {
    if (request.url === "/add") {
      const form = await readForm(request);
      add(form.get("name"), parseAmount(form.get("amount")));
    } else {
      remove(Number(request.url.split("/").at(-1)));
    }
    return response.writeHead(303, { location: "/" }).end();
  }
  if (request.url === "/logo.svg") return response.writeHead(200, { "content-type": "image/svg+xml" }).end(logo);
  return response.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(render(list()));
}

createServer(handle).listen(Number(process.env.PORT));
