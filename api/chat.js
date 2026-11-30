import { answerQuestion } from "../server/chat/answer.js";
import { chatConfigurationIssue } from "../server/chat/readiness.js";
import { checkRate } from "../server/chat/storage.js";
import { body, checkOrigin, handleError, HttpError, method, send } from "../server/chat/http.js";

const languages = new Set(["en", "hi", "gu"]);

export default async function chat(req, res) {
  const duration = Number(process.env.CHAT_DEADLINE_MS);
  const deadline = AbortSignal.timeout(duration > 0 && duration <= 25000 ? Math.floor(duration) : 20000);
  const disconnect = new AbortController();
  const signal = AbortSignal.any([deadline, disconnect.signal]);
  const onClose = () => disconnect.abort();
  res.once("close", onClose);
  try {
    method(req, res, "POST");
    checkOrigin(req);
    const data = await body(req);
    const message = typeof data.message === "string" ? data.message.trim() : "";
    if (!message || message.length > 2000) throw new HttpError(400, "INVALID_MESSAGE");
    const language = data.language || "en";
    if (!languages.has(language)) throw new HttpError(400, "INVALID_LANGUAGE");
    const history = Array.isArray(data.history)
      ? data.history.slice(-10).filter((turn) => turn && ["user", "assistant"].includes(turn.role) && typeof turn.content === "string")
        .map(({ role, content }) => ({ role, content: content.slice(0, 4000) }))
      : [];
    const reason = chatConfigurationIssue();
    if (reason) return send(res, 503, { error: "CHAT_UNAVAILABLE", reason });
    const rate = await checkRate(req, "chat", signal);
    if (!rate.allowed) {
      res.setHeader("Retry-After", rate.retryAfter);
      throw new HttpError(429, "RATE_LIMITED");
    }
    signal.throwIfAborted();
    const result = await answerQuestion(message, history, language, signal);
    signal.throwIfAborted();
    send(res, 200, result);
  } catch (error) {
    handleError(res, error, signal);
  } finally {
    res.off("close", onClose);
  }
}
