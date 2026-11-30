import { Fragment, useEffect, useState } from "react";
import { Copy, Pencil, RotateCcw, ThumbsDown, ThumbsUp, Volume2, VolumeX } from "lucide-react";
import { request } from "./useChat";

export function safeLink(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password &&
      ["www.ganpatuniversitygoa.in", "ganpatuniversitygoa.in", "admissiongoa.ganpatuniversity.ac.in"].includes(url.hostname) && !url.port) {
      return url.href;
    }
  } catch {
    // Chat output is untrusted.
  }
  return null;
}

function inline(text) {
  return text.split(/(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([^)\n]+\)|\x60[^\x60\n]+\x60)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("\x60") && part.endsWith("\x60") && part.length > 2) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = safeLink(link[2]);
      return href ? <a key={index} href={href} target="_blank" rel="noopener noreferrer">{link[1]}</a> : link[1];
    }
    return part;
  });
}

export function SafeMarkdown({ content }) {
  return content.split(/\n{2,}/).map((paragraph, index) => (
    <p key={index}>{paragraph.split("\n").map((line, lineIndex) => (
      <Fragment key={lineIndex}>{lineIndex > 0 && <br />}{inline(line.replace(/^\s*[-*]\s+/, "• "))}</Fragment>
    ))}</p>
  ));
}

export function MessageRow({ turn, text, onEdit, onRegenerate, feedbackEnabled }) {
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [actionError, setActionError] = useState("");
  const user = turn.role === "user";

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function readAloud() {
    const speech = window.speechSynthesis;
    speech.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(turn.content.replace(/[*#_\x60]/g, ""));
    utterance.lang = ({ hi: "hi-IN", gu: "gu-IN" })[turn.language] || "en-IN";
    utterance.onend = utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    speech.speak(utterance);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(turn.content);
      setCopied(true);
      setActionError("");
    } catch {
      setActionError(text.requestFailed);
    }
  }

  async function rate(type) {
    setRating("sending");
    try {
      await request("/api/feedback", {
        payload: { type, language: turn.language || "en" }, signal: AbortSignal.timeout(6500),
      });
      setRating(type);
      setActionError("");
    } catch {
      setRating("");
      setActionError(text.requestFailed);
    }
  }

  const CopyIcon = speaking ? VolumeX : Volume2;
  return (
    <div className={"goa-chat-message" + (user ? " goa-chat-user" : "")}>
      <div className="goa-chat-bubble">
        {user ? turn.content : <SafeMarkdown content={turn.content} />}
        {Boolean(turn.sources?.length) && (
          <div className="goa-chat-sources">
            <strong>{text.sourcesLabel}</strong>
            {turn.sources.map(({ url, page_title: title }) => {
              const safe = safeLink(url);
              return safe && <a key={safe} href={safe} target="_blank" rel="noopener noreferrer">{title}</a>;
            })}
          </div>
        )}
      </div>
      <div className="goa-chat-message-actions">
        {user ? onEdit && <button type="button" aria-label={text.edit} title={text.edit} onClick={onEdit}><Pencil size={15} /></button> : <>
          <button type="button" aria-label={copied ? text.copied : text.copy} title={copied ? text.copied : text.copy} onClick={copy}><Copy size={15} /></button>
          {"speechSynthesis" in window && <button type="button" title={text.readAloud} aria-label={speaking ? text.stopAudio : text.readAloud} aria-pressed={speaking} onClick={readAloud}><CopyIcon size={15} /></button>}
          {onRegenerate && <button type="button" aria-label={text.regenerate} title={text.regenerate} onClick={onRegenerate}><RotateCcw size={15} /></button>}
          {feedbackEnabled && turn.found && <>
            <button type="button" aria-label={text.helpful} title={text.helpful} aria-pressed={rating === "like"} disabled={Boolean(rating)} onClick={() => rate("like")}><ThumbsUp size={15} /></button>
            <button type="button" aria-label={text.notHelpful} title={text.notHelpful} aria-pressed={rating === "dislike"} disabled={Boolean(rating)} onClick={() => rate("dislike")}><ThumbsDown size={15} /></button>
          </>}
        </>}
        {actionError && <span role="status">{actionError}</span>}
      </div>
    </div>
  );
}
