const MAX_BODY = 50 * 1024;

export class HttpError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

export function send(res, status, payload) {
  if (res.destroyed || res.writableEnded) return;
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(payload));
}

export async function body(req) {
  if (Number(req.headers["content-length"]) > MAX_BODY) throw new HttpError(413, "TOO_LARGE");
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers["content-type"] || "")) {
    throw new HttpError(415, "JSON_REQUIRED");
  }
  let raw = req.body;
  if (raw === undefined) {
    const chunks = [];
    let length = 0;
    for await (const chunk of req.iterator({ destroyOnReturn: false })) {
      length += chunk.length;
      if (length > MAX_BODY) {
        req.resume();
        throw new HttpError(413, "TOO_LARGE");
      }
      chunks.push(chunk);
    }
    raw = Buffer.concat(chunks).toString("utf8");
  }
  const bytes = Buffer.byteLength(typeof raw === "string" ? raw : JSON.stringify(raw));
  if (bytes > MAX_BODY) throw new HttpError(413, "TOO_LARGE");
  let result;
  try {
    result = typeof raw === "string" ? JSON.parse(raw) : raw;
  } catch {
    throw new HttpError(400, "INVALID_JSON");
  }
  if (!result || typeof result !== "object" || Array.isArray(result)) throw new HttpError(400, "INVALID_JSON");
  return result;
}

export function method(req, res, allowed) {
  if (req.method === allowed) return;
  res.setHeader("Allow", allowed);
  throw new HttpError(405, "METHOD_NOT_ALLOWED");
}

export function checkOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return;
  const protocol = process.env.VERCEL ? "https:" : "http:";
  if (origin !== protocol + "//" + req.headers.host) throw new HttpError(403, "ORIGIN_NOT_ALLOWED");
}

export function handleError(res, error, signal) {
  if (error instanceof HttpError) return send(res, error.status, { error: error.code });
  if (signal?.aborted && signal.reason?.name === "TimeoutError") return send(res, 504, { error: "TIMEOUT" });
  return send(res, 503, { error: "SERVICE_UNAVAILABLE" });
}
