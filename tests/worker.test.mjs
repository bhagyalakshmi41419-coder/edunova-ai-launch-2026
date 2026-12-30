import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../worker.js", import.meta.url), "utf8");
const moduleUrl = "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const { default: worker, ChatHourlyLimiter } = await import(moduleUrl);

function limiterEnv(result = { allowed: true, remaining: 29 }) {
  return {
    CHAT_LIMITER: {
      idFromName: () => ({ id: "test" }),
      get: () => ({
        fetch: async () => Response.json(result)
      })
    },
    ASSETS: { fetch: async () => new Response("asset") }
  };
}

test("health does not claim chat is ready from a backup-only AI binding", async () => {
  const response = await worker.fetch(new Request("https://staging.example/api/health"), {
    AI: { run: async () => ({ response: "unused" }) }
  });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.status, "needs_model_host");
  assert.equal(data.capabilities.chat, false);
  assert.equal(data.capabilities.workersAiBackup, false);
});

test("chat endpoint rejects requests without the exact same-origin header", async () => {
  const response = await worker.fetch(new Request("https://staging.example/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "nexresearch", messages: [{ role: "user", content: "hello" }] })
  }), limiterEnv());
  assert.equal(response.status, 403);
});

test("chat endpoint rejects cross-origin requests", async () => {
  const response = await worker.fetch(new Request("https://staging.example/api/chat", {
    method: "POST",
    headers: { Origin: "https://attacker.example", "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "nexresearch", messages: [{ role: "user", content: "hello" }] })
  }), limiterEnv());
  assert.equal(response.status, 403);
});

test("chat endpoint returns 429 and Retry-After when the IP limit is reached", async () => {
  const response = await worker.fetch(new Request("https://staging.example/api/chat", {
    method: "POST",
    headers: { Origin: "https://staging.example", "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "nexresearch", messages: [{ role: "user", content: "hello" }] })
  }), limiterEnv({ allowed: false, retryAfter: 321 }));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("Retry-After"), "321");
});

test("chat endpoint validates agent mode after rate limiting", async () => {
  const response = await worker.fetch(new Request("https://staging.example/api/chat", {
    method: "POST",
    headers: { Origin: "https://staging.example", "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "unknown-agent", messages: [{ role: "user", content: "hello" }] })
  }), limiterEnv());
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /Invalid AI mode/);
});

test("chat endpoint fails closed if its rate limiter binding is missing", async () => {
  const response = await worker.fetch(new Request("https://staging.example/api/chat", {
    method: "POST",
    headers: { Origin: "https://staging.example", "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "nexresearch", messages: [{ role: "user", content: "hello" }] })
  }), { ASSETS: { fetch: async () => new Response("asset") } });
  assert.equal(response.status, 503);
});

test("hourly Durable Object limiter enforces the configured request cap", async () => {
  const data = new Map();
  const ctx = {
    storage: {
      transaction: async fn => fn({
        get: async key => data.get(key),
        put: async (key, value) => data.set(key, value)
      })
    }
  };
  const limiter = new ChatHourlyLimiter(ctx, {});
  const request = () => new Request("https://chat-limit/check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ limit: 1 })
  });
  const first = await (await limiter.fetch(request())).json();
  const second = await (await limiter.fetch(request())).json();
  assert.equal(first.allowed, true);
  assert.equal(second.allowed, false);
  assert.ok(second.retryAfter > 0);
});
