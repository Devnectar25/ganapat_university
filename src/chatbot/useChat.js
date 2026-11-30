import { useEffect, useRef, useState } from "react";
import { languages } from "./i18n";

const historyKey = "guni-goa:history:v1";
const languageKey = "guni-goa:language:v1";
const MAX_CHATS = 50;

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is optional in private browsing and file previews.
  }
}

export async function request(path, { payload, signal } = {}) {
  const response = await fetch(path, {
    method: payload ? "POST" : "GET",
    headers: payload ? { "Content-Type": "application/json" } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
    cache: "no-store",
    signal,
  });
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error("Chat request failed"), { status: response.status });
  return data;
}

export function useChat() {
  const [conversations, setConversations] = useState(() => {
    const stored = read(historyKey, []);
    return Array.isArray(stored) ? stored.filter((item) => item?.id && Array.isArray(item.turns)).slice(0, MAX_CHATS) : [];
  });
  const [activeId, setActiveId] = useState(null);
  const [language, setLanguage] = useState(() => {
    const selected = read(languageKey, "en");
    return languages.includes(selected) ? selected : "en";
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(null);
  const active = conversations.find(({ id }) => id === activeId);
  const turns = active?.turns || [];

  useEffect(() => store(historyKey, conversations), [conversations]);
  useEffect(() => store(languageKey, language), [language]);
  useEffect(() => () => pending.current?.abort(), []);

  function stop() {
    pending.current?.abort();
    pending.current = null;
    setBusy(false);
  }

  function select(id) {
    stop();
    setError("");
    setActiveId(id);
  }

  function remove(id) {
    if (id === activeId) select(null);
    setConversations((items) => items.filter((item) => item.id !== id));
  }

  function save(id, updated) {
    setConversations((items) => [
      { id, title: updated[0].content.slice(0, 56), turns: updated },
      ...items.filter((item) => item.id !== id),
    ].slice(0, MAX_CHATS));
  }

  async function send(text, previous = turns) {
    const message = text.trim().slice(0, 2000);
    if (!message || pending.current) return;
    const id = activeId || crypto.randomUUID();
    const clean = previous.length && previous.at(-1).role === "user" ? previous.slice(0, -1) : previous;
    const updated = [...clean, { role: "user", content: message }].slice(-60);
    const controller = new AbortController();
    const timeout = AbortSignal.timeout(25000);
    pending.current = controller;
    setActiveId(id);
    save(id, updated);
    setError("");
    setBusy(true);

    try {
      const last = clean.slice(-10).map(({ role, content }) => ({ role, content: content.slice(0, 2000) }));
      const data = await request("/api/chat", {
        payload: { message, history: last, language },
        signal: AbortSignal.any([controller.signal, timeout]),
      });
      if (pending.current !== controller) return;
      if (typeof data.answer !== "string" || !Array.isArray(data.sources)) throw new Error("Invalid chat response");
      save(id, [...updated, { role: "assistant", content: data.answer, sources: data.sources, language: data.language, found: data.found }]);
    } catch (error) {
      if (pending.current !== controller) return;
      setError(timeout.aborted || error.status === 504 ? "timeout" : error.status === 429 ? "rate" : "unavailable");
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setBusy(false);
      }
    }
  }

  return { conversations, activeId, turns, language, setLanguage, busy, error, setError, stop, select, remove, send };
}
