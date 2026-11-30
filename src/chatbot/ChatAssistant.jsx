import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Bot, ChevronDown, ClipboardList, GraduationCap, History, MapPin, Maximize2, Mic, MicOff, Minimize2, Plus, Send, Sparkle, Square, Trash2, X } from "lucide-react";
import { EMAIL } from "../data/goa";
import { GOA_LOGO } from "../data/branding";
import { EnquiryForm } from "./EnquiryForm";
import { LanguageToggle } from "./LanguageToggle";
import { MessageRow } from "./MessageRow";
import { TypingIndicator } from "./TypingIndicator";
import { translations } from "./i18n";
import { request, useChat } from "./useChat";
import { useVoice } from "./useVoice";
import "./chatbot.css";

const promptIcons = [GraduationCap, ClipboardList, GraduationCap, MapPin];
const mobileQuery = '(max-width: 600px)';
const hosted = import.meta.env.VITE_CHAT_HOME_URL;

function hostedLink() {
  try {
    const url = new URL(hosted);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    url.hash = "assistant";
    return url.href;
  } catch {
    return null;
  }
}

export function ChatAssistant() {
  const chat = useChat();
  const [mode, setMode] = useState(() => location.hash === "#assistant" ? "compact" : "closed");
  const [mobile, setMobile] = useState(() => matchMedia(mobileQuery).matches);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [health, setHealth] = useState(null);
  const [statusCheck, setStatusCheck] = useState(0);
  const dialog = useRef(null);
  const launcher = useRef(null);
  const composer = useRef(null);
  const transcript = useRef(null);
  const enquiryTrigger = useRef(null);
  const wasOpen = useRef(false);
  const wasModal = useRef(false);
  const titleId = useId();
  const panelId = useId();
  const text = translations[chat.language];
  const shown = mode === "compact" || mode === "expanded";
  const expanded = mode === "expanded" || (shown && mobile);
  const localFile = location.protocol === "file:";
  const available = !localFile && health?.ready === true;
  const checking = shown && !localFile && health === null;
  const status = checking ? text.statusChecking : available ? text.statusReady : text.statusUnavailable;
  const unavailable = localFile ? text.standalone
    : health?.reason === "PROVIDER_NOT_CONFIGURED" || health?.reason === "RATE_PROTECTION_NOT_CONFIGURED"
      ? text.notConfigured : text.unavailable;
  const voice = useVoice({ enabled: shown && available, text, onTranscript: setDraft });

  useEffect(() => {
    const query = matchMedia(mobileQuery);
    const resize = () => setMobile(query.matches);
    query.addEventListener("change", resize);
    return () => query.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    const update = () => setStatusCheck((value) => value + 1);
    window.addEventListener("online", update);
    return () => window.removeEventListener("online", update);
  }, []);

  useEffect(() => {
    if (!shown || localFile) return;
    const control = new AbortController();
    request("/api/health", { signal: AbortSignal.any([control.signal, AbortSignal.timeout(5000)]) })
      .then((status) => { if (!control.signal.aborted) setHealth(status); })
      .catch(() => { if (!control.signal.aborted) setHealth({ ready: false }); });
    return () => control.abort();
  }, [shown, localFile, statusCheck]);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!shown) {
      if (element.open) element.close();
      if (wasOpen.current) launcher.current?.focus();
      wasOpen.current = false;
      return;
    }
    if (element.open && wasModal.current !== expanded) element.close();
    if (!element.open) {
      if (expanded) element.showModal();
      else element.show();
    }
    wasOpen.current = true;
    wasModal.current = expanded;
  }, [shown, expanded]);

  useEffect(() => {
    if (shown && transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [shown, enquiryOpen, chat.turns, chat.busy, chat.error]);

  function close() {
    chat.stop();
    window.speechSynthesis?.cancel();
    setEnquiryOpen(false);
    setMode("closed");
  }

  function open() {
    if (mode === "closed") setHealth(null);
    setHistoryOpen(false);
    setMode("compact");
  }

  function select(id) {
    if (mobile || !expanded) setHistoryOpen(false);
    setEditIndex(null);
    setDraft("");
    chat.select(id);
  }

  function send(value = draft, useEdit = true) {
    if (!available || chat.busy || !value.trim()) return;
    const previous = !useEdit || editIndex === null ? chat.turns : chat.turns.slice(0, editIndex);
    chat.send(value, previous);
    setEditIndex(null);
    setDraft("");
    composer.current?.focus();
  }

  function openEnquiry(event) {
    enquiryTrigger.current = event.currentTarget;
    setEnquiryOpen(true);
  }

  function closeEnquiry() {
    setEnquiryOpen(false);
    requestAnimationFrame(() => enquiryTrigger.current?.focus());
  }

  function sendQuickQuestion(prompt) {
    if (mobile || !expanded) setHistoryOpen(false);
    send(prompt, false);
  }

  function retry(index) {
    const question = chat.turns[index];
    if (available && question?.role === "user") chat.send(question.content, chat.turns.slice(0, index));
  }

  const hostedUrl = hostedLink();
  return (
    <div className="goa-chat">
      {!shown && (
        <button ref={launcher} className="goa-chat-launcher" type="button" aria-label="Ask GUNi AI"
          aria-controls={panelId} aria-expanded={shown} onClick={open}>
          <span className="goa-launcher-robot" aria-hidden="true">
            <Bot size={29} strokeWidth={1.65} />
            <Sparkle className="goa-launcher-sparkle" size={12} fill="currentColor" strokeWidth={1.25} />
          </span>
          <span className="goa-chat-tooltip" aria-hidden="true">Ask GUNi AI</span>
          {mode === "minimized" && chat.busy && <span className="goa-chat-launcher-dot" />}
        </button>
      )}
      <dialog ref={dialog} id={panelId} aria-labelledby={titleId} lang={chat.language}
        className={"goa-chat-panel" + (expanded ? " goa-chat-expanded" : "")}
        onCancel={(event) => { event.preventDefault(); enquiryOpen ? closeEnquiry() : close(); }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && !expanded) {
            event.stopPropagation();
            if (enquiryOpen) closeEnquiry();
            else close();
          }
        }}>
        <header className="goa-chat-header">
          {expanded && !mobile && <img className="goa-chat-header-logo" src={GOA_LOGO} alt="Ganpat University Goa" />}
          <div className="goa-chat-identity"><h2 id={titleId}>GUNi Goa Assistant</h2><span className="goa-chat-connection" data-ready={available} role="status">{status}</span></div>
          <div className="goa-chat-controls">
            <button type="button" aria-label="Minimize chat" title="Minimize chat" onClick={() => setMode("minimized")}><ChevronDown size={17} /></button>
            {!mobile && <button type="button" aria-label={expanded ? "Restore compact chat" : "Expand chat"} title={expanded ? "Restore compact chat" : "Expand chat"} onClick={() => { setHistoryOpen(!expanded); setMode(expanded ? "compact" : "expanded"); }}>
              {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>}
            <button type="button" aria-label="Close chat" title="Close chat" onClick={close}><X size={19} /></button>
          </div>
        </header>
        <div className="goa-chat-toolbar">
          <div className="goa-chat-toolbar-actions">
            <button type="button" className="goa-chat-history-toggle" title={text.recentChats} aria-label={text.recentChats} aria-expanded={historyOpen} disabled={enquiryOpen} onClick={() => setHistoryOpen(!historyOpen)}>
              <History size={18} aria-hidden="true" />
            </button>
            <button type="button" disabled={enquiryOpen} onClick={() => select(null)}><Plus size={16} aria-hidden="true" />{text.newChat}</button>
            <button type="button" className="goa-enquiry-button" disabled={enquiryOpen} onClick={openEnquiry}>{text.enquiry.open}</button>
          </div>
          <LanguageToggle currentLanguage={chat.language} onLanguageChange={chat.setLanguage} />
        </div>
        {enquiryOpen && <EnquiryForm text={text.enquiry} onClose={closeEnquiry} />}
        <div className="goa-chat-workspace" data-history={historyOpen} hidden={enquiryOpen}>
          <aside className="goa-chat-history" aria-label={text.recentChats} hidden={!historyOpen}>
            <button type="button" className="goa-enquiry-button goa-enquiry-sidebar-button" onClick={openEnquiry}>{text.enquiry.open}</button>
            <section className="goa-chat-quick-questions" aria-label={text.quickQuestions}>
              <h3>{text.quickQuestions}</h3>
              {text.prompts.map((prompt) => (
                <button key={prompt} type="button" disabled={!available || chat.busy} onClick={() => sendQuickQuestion(prompt)}>{prompt}</button>
              ))}
            </section>
            <h3>{text.recentChats}</h3>
            {chat.conversations.length === 0 && <p>{text.noChats}</p>}
            {chat.conversations.map(({ id, title }) => (
              <div className="goa-chat-history-item" key={id}>
                <button type="button" aria-current={id === chat.activeId ? "true" : undefined} onClick={() => select(id)}>{title}</button>
                <button type="button" aria-label={text.deleteChat + " " + title} title={text.deleteChat} onClick={() => chat.remove(id)}><Trash2 size={15} /></button>
              </div>
            ))}
          </aside>
          <div className="goa-chat-main">
            <div ref={transcript} className="goa-chat-transcript" role="log" aria-label="Chat messages" aria-live="polite">
              {chat.turns.length === 0 && (
                <div className="goa-chat-welcome">
                  <img src={GOA_LOGO} alt="" className="goa-chat-welcome-logo" />
                  <h3>{text.welcomeTitle}</h3>
                  <p>{text.welcome}</p>
                  <div className="goa-chat-prompts">
                    {text.prompts.map((prompt, index) => {
                      const Icon = promptIcons[index];
                      return <button key={prompt} type="button" disabled={!available} onClick={() => send(prompt)}><Icon size={16} aria-hidden="true" /><span>{prompt}</span></button>;
                    })}
                  </div>
                </div>
              )}
              {chat.turns.map((turn, index) => (
                <MessageRow key={chat.activeId + "-" + index + "-" + turn.content} turn={turn} text={text} feedbackEnabled={available && health.feedback}
                  onEdit={available && !chat.busy && turn.role === "user" ? () => {
                    setEditIndex(index);
                    setDraft(turn.content);
                    composer.current?.focus();
                  } : undefined}
                  onRegenerate={available && !chat.busy && turn.role === "assistant" ? () => retry(index - 1) : undefined} />
              ))}
              {chat.busy && <TypingIndicator label={text.pending} />}
              {chat.error && available && (
                <div className="goa-chat-notice" role="status">
                  <p>{text[chat.error]}</p>
                  {chat.turns.at(-1)?.role === "user" && <button type="button" onClick={() => retry(chat.turns.length - 1)}>{text.retry}</button>}
                </div>
              )}
            </div>
            {!available && !checking && (
              <div className="goa-chat-service-note" role="status">
                <span>{unavailable}</span>
                <a href={"mailto:" + EMAIL}>{text.admissionsLink}</a>
                {localFile && hostedUrl && <> · <a href={hostedUrl} target="_blank" rel="noopener noreferrer">{text.openOnline}</a></>}
                {!localFile && <button type="button" onClick={() => { setHealth(null); setStatusCheck((value) => value + 1); }}>{text.retry}</button>}
              </div>
            )}
            <form className="goa-chat-composer" onSubmit={(event) => { event.preventDefault(); send(); }}>
              <input ref={composer} aria-label={text.placeholder} placeholder={text.placeholder} value={draft}
                onChange={(event) => setDraft(event.target.value)} maxLength={2000} disabled={!available} />
              {editIndex !== null && <button type="button" aria-label={text.cancel} onClick={() => { setEditIndex(null); setDraft(""); }}><X size={17} /></button>}
              {voice.supported && <button type="button" disabled={!available} aria-pressed={voice.listening}
                aria-label={voice.listening ? text.stopListening : text.voiceInput} onClick={voice.toggle}>
                {voice.listening ? <MicOff size={18} /> : <Mic size={18} />}
              </button>}
              {chat.busy
                ? <button type="button" aria-label={text.stopGenerating} onClick={() => { chat.stop(); chat.setError("stopped"); }}><Square size={16} /></button>
                : <button type="submit" aria-label={text.sendMessage} disabled={!available || !draft.trim()}><Send size={17} /></button>}
            </form>
            <p className="goa-chat-credit">Powered by <a href="https://devnectar.in/" target="_blank" rel="noopener noreferrer">devNectar</a></p>
            {voice.error && <p className="goa-chat-voice-error" role="status">{voice.error}</p>}
          </div>
        </div>
      </dialog>
    </div>
  );
}
