import { records } from "../server/chat/knowledge.js";
import { chatConfigurationIssue } from "../server/chat/readiness.js";
import { redis, redisEnabled } from "../server/chat/storage.js";
import { handleError, method, send } from "../server/chat/http.js";

export default async function health(req, res) {
  try {
    method(req, res, "GET");
    const sharedStorage = redisEnabled();
    const feedback = sharedStorage && await redis(["PING"]).then((result) => result === "PONG", () => false);
    const reason = chatConfigurationIssue() || (sharedStorage && !feedback ? "SHARED_STORAGE_UNAVAILABLE" : null);
    send(res, 200, { ready: !reason, reason, feedback, rateLimit: sharedStorage ? "redis" : "instance", records: records.length });
  } catch (error) {
    handleError(res, error);
  }
}
