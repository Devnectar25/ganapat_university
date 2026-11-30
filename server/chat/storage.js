import { createHash } from "node:crypto";
import limiter from "./localRateLimit.cjs";

export const namespace = "guni:goa:" + (process.env.VERCEL_ENV || "local");
export const redisEnabled = () => Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

export async function redis(command, signal) {
  const timeout = AbortSignal.timeout(2000);
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL, {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.UPSTASH_REDIS_REST_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    redirect: "error",
  });
  if (!response.ok) throw new Error("Chat storage request failed");
  const data = await response.json();
  if (data.error) throw new Error("Chat storage command failed");
  return data.result;
}

const increment = "local value = redis.call('INCR', KEYS[1]); if value == 1 then redis.call('EXPIRE', KEYS[1], 65) end; return value";

export async function checkRate(req, route, signal) {
  // Vercel provides the client IP. Local requests use the socket address.
  const headers = process.env.VERCEL ? req.headers : {};
  if (!redisEnabled()) return limiter.checkRateLimit({ headers, socket: req.socket });
  const now = Date.now();
  const ip = limiter.getClientIp({ headers, socket: req.socket });
  const client = createHash("sha256").update(ip).digest("hex");
  const key = [namespace, "limits", route, Math.floor(now / 60000), client].join(":");
  const count = await redis(["EVAL", increment, "1", key], signal);
  return { allowed: Number(count) <= 30, retryAfter: 60 - Math.floor(now / 1000) % 60 };
}

export async function recordFeedback({ id, type, language }, signal) {
  // Keep bounded ratings only, without chat text, identifiers from the browser, or addresses.
  return redis(["XADD", namespace + ":feedback", "MAXLEN", "10000", "*", "id", id,
    "rating", type, "language", language], signal);
}
