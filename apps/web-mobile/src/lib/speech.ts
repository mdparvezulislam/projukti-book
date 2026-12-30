/**
 * Studio-grade Bangladeshi Bangla & English Speech Engine.
 * Primary: Neural voice via backend `/api/tts/speak` (`edge-tts`: `bn-BD-NabanitaNeural` / `bn-BD-PradeepNeural`),
 *          cached in memory as Blob URLs so replays are instant.
 * Fallback: Cleaned Web Speech API (ranks `bn-BD` / Google Bangla / `bn-IN` voices cleanly).
 */

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) || "http://127.0.0.1:8000";

const audioCache = new Map<string, string>();
let activeAudio: HTMLAudioElement | null = null;
let activeAbort: AbortController | null = null;
let activeOnEnd: (() => void) | null = null;

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[`*_#~>|[\]{}]/g, " ")
    .replace(/[•·→←↔⇒✓✗★☆]/g, "। ")
    .replace(/\((ক|খ|গ|ঘ|i|ii|iii|iv)\)/g, " $1, ")
    .replace(/\s*\/\s*/g, " অথবা ")
    .replace(/\s*[—–-]{2,}\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && ("Audio" in window || "speechSynthesis" in window);
}

export function stopSpeaking(): void {
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // Ignore pause errors.
    }
    activeAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors.
    }
  }
  if (activeOnEnd) {
    const cb = activeOnEnd;
    activeOnEnd = null;
    cb();
  }
}

function getBestLocalVoice(lang: "bn" | "en"): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (lang === "en") {
    return (
      voices.find((v) => /natural|aria|samantha|google us english/i.test(v.name) && v.lang.toLowerCase().startsWith("en")) ??
      voices.find((v) => v.lang.toLowerCase() === "en-us") ??
      voices.find((v) => v.lang.toLowerCase().startsWith("en")) ??
      null
    );
  }
  // Prefer Bangladeshi Bengali neural/Google voices over generic fallbacks
  return (
    voices.find((v) => v.lang.toLowerCase() === "bn-bd" && /google|natural|nabanita|pradeep/i.test(v.name)) ??
    voices.find((v) => v.lang.toLowerCase() === "bn-bd") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("bn") && /google|natural/i.test(v.name)) ??
    voices.find((v) => v.lang.toLowerCase().startsWith("bn")) ??
    null
  );
}

function speakWithBrowserFallback(
  text: string,
  lang: "bn" | "en",
  onEnd?: () => void
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang === "en" ? "en-US" : "bn-BD";
  utter.rate = lang === "en" ? 0.94 : 0.88;
  utter.pitch = 1.0;

  const voice = getBestLocalVoice(lang);
  if (voice) utter.voice = voice;

  activeOnEnd = onEnd ?? null;
  utter.onend = () => {
    const cb = activeOnEnd;
    activeOnEnd = null;
    cb?.();
  };
  utter.onerror = () => {
    const cb = activeOnEnd;
    activeOnEnd = null;
    cb?.();
  };

  window.speechSynthesis.speak(utter);
  return true;
}

export function speakText(
  rawText: string,
  lang: "bn" | "en" = "bn",
  opts?: {
    voice?: "female" | "male";
    rate?: number;
    onEnd?: () => void;
    onSource?: (src: "neural" | "browser") => void;
  }
): boolean {
  if (!isSpeechSupported()) return false;
  const text = cleanSpeechText(rawText);
  if (!text) return false;

  stopSpeaking();

  const voiceGender = opts?.voice ?? "female";
  const cacheKey = `${lang}|${voiceGender}|${text.slice(0, 1200)}`;
  const onEnd = opts?.onEnd;

  const playUrl = (url: string) => {
    const audio = new Audio(url);
    activeAudio = audio;
    activeOnEnd = onEnd ?? null;
    opts?.onSource?.("neural");
    audio.onended = () => {
      activeAudio = null;
      const cb = activeOnEnd;
      activeOnEnd = null;
      cb?.();
    };
    audio.onerror = () => {
      activeAudio = null;
      speakWithBrowserFallback(text, lang, onEnd);
    };
    audio.play().catch(() => {
      activeAudio = null;
      speakWithBrowserFallback(text, lang, onEnd);
    });
  };

  const cached = audioCache.get(cacheKey);
  if (cached) {
    playUrl(cached);
    return true;
  }

  // Try neural Bangladeshi Bangla voice from backend first
  const abort = new AbortController();
  activeAbort = abort;
  activeOnEnd = onEnd ?? null;

  fetch(`${API_BASE_URL.replace(/\/$/, "")}/api/tts/speak`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: text.slice(0, 1600),
      lang,
      voice: voiceGender,
      rate: lang === "bn" ? "-6%" : "-4%",
    }),
    signal: abort.signal,
  })
    .then(async (resp) => {
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const blob = await resp.blob();
      if (abort.signal.aborted) return;
      const url = URL.createObjectURL(blob);
      if (audioCache.size > 40) {
        const firstKey = audioCache.keys().next().value;
        if (firstKey) {
          const old = audioCache.get(firstKey);
          if (old) URL.revokeObjectURL(old);
          audioCache.delete(firstKey);
        }
      }
      audioCache.set(cacheKey, url);
      activeAbort = null;
      playUrl(url);
    })
    .catch(() => {
      if (abort.signal.aborted) return;
      activeAbort = null;
      opts?.onSource?.("browser");
      speakWithBrowserFallback(text, lang, onEnd);
    });

  return true;
}
