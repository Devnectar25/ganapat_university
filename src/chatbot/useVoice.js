import { useEffect, useRef, useState } from "react";

export function useVoice({ enabled, text, onTranscript }) {
  const recognition = useRef(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  useEffect(() => {
    if (!enabled || !SpeechRecognition) return;
    setError("");
    const instance = new SpeechRecognition();
    instance.interimResults = true;
    instance.lang = text.voiceLang;
    instance.onstart = () => setListening(true);
    instance.onend = () => setListening(false);
    instance.onresult = (event) => {
      const transcript = Array.from(event.results, (result) => result[0].transcript).join(" ").trim();
      if (transcript) onTranscript(transcript.slice(0, 2000));
    };
    instance.onerror = (event) => {
      setListening(false);
      if (event.error !== "aborted") setError(event.error === "no-speech" ? text.voiceNoSpeech : text.voiceUnsupported);
    };
    recognition.current = instance;
    return () => {
      instance.onstart = instance.onend = instance.onresult = instance.onerror = null;
      instance.abort();
      recognition.current = null;
      setListening(false);
    };
  }, [enabled, onTranscript, SpeechRecognition, text]);

  function toggle() {
    if (!recognition.current) return;
    setError("");
    try {
      if (listening) recognition.current.stop();
      else recognition.current.start();
    } catch {
      setError(text.voiceUnsupported);
    }
  }

  return { supported: Boolean(SpeechRecognition), listening, error, toggle };
}
