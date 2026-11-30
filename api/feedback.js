import { randomUUID } from "node:crypto";
import { checkRate, recordFeedback, redisEnabled } from "../server/chat/storage.js";
import { body, checkOrigin, handleError, HttpError, method, send } from "../server/chat/http.js";

export default async function feedback(req, res) {
  const signal = AbortSignal.timeout(5000);
  try {
    method(req, res, "POST");
    checkOrigin(req);
    const { type, language } = await body(req);
    if (!["like", "dislike"].includes(type) || !["en", "hi", "gu"].includes(language)) {
      throw new HttpError(400, "INVALID_FEEDBACK");
    }
    if (!redisEnabled()) throw new HttpError(503, "FEEDBACK_UNAVAILABLE");
    const rate = await checkRate(req, "feedback", signal);
    if (!rate.allowed) {
      res.setHeader("Retry-After", rate.retryAfter);
      throw new HttpError(429, "RATE_LIMITED");
    }
    const id = randomUUID();
    await recordFeedback({ id, type, language }, signal);
    send(res, 200, { logged: true, id });
  } catch (error) {
    handleError(res, error, signal);
  }
}
