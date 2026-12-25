const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");

process.env.JWT_SECRET ||= "test-only-secret-that-is-long-enough";
process.env.DATABASE_URL ||= "postgresql://localhost/test";

const { app } = require("../src/server");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await once(server, "listening");
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.close();
  await once(server, "close");
});

test("serves the homepage", async () => {
  const response = await fetch(baseUrl);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /MONDO ELYZAR/);
});

test("serves the homepage logo as a PNG", async () => {
  const response = await fetch(`${baseUrl}/elyzar-logo.png`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^image\/png/);
  assert.ok((await response.arrayBuffer()).byteLength > 0);
});

test("exports the shared app from the serverless catch-all", () => {
  assert.equal(require("../api/[...path]"), app);
});
