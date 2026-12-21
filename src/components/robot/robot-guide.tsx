'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Heart,
  Mic,
  MicOff,
  Send,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { selectVoiceForLanguage } from '@/lib/voice-utils';

export type RobotState =
  | 'idle'
  | 'greeting'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'success'
  | 'retry'
  | 'offline';

type Lang = 'en' | 'tanglish' | 'ta';

const STATE_LABELS: Record<RobotState, string> = {
  idle: 'Ready to help',
  greeting: 'Hello! Ask me anything',
  listening: 'Listening to your voice…',
  thinking: 'Thinking…',
  speaking: 'Speaking response',
  success: 'Answered',
  retry: 'Please try again',
  offline: 'Offline — limited help',
};

type ChatMessage = {
  id: string;
  role: 'robot' | 'user';
  text: string;
  matches?: { title: string; domain: string; href: string }[];
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

const INITIAL_MSG: ChatMessage = {
  id: 'welcome',
  role: 'robot',
  text: 'Hi! I am your Nexviora guide. Ask me about any of our 12 domains & 115 courses, quizzes, 2P battles, or login help.',
};

export function RobotGuide() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [robotState, setRobotState] = useState<RobotState>('greeting');
  const [input, setInput] = useState('');
  const [muted, setMuted] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MSG]);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const onOffline = () => setRobotState('offline');
    const onOnline = () => setRobotState('idle');
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
      window.speechSynthesis?.cancel();
      recognitionRef.current?.stop();
      abortRef.current?.abort();
    };
  }, []);

  function speakText(text: string) {
    if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    const selection = selectVoiceForLanguage(lang);
    setVoiceNotice(selection.notice);
    if (!selection.available && lang === 'ta') {
      setRobotState('success');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    if (selection.voice) utterance.voice = selection.voice;
    utterance.lang = selection.bcp47;
    utterance.rate = 0.98;
    utterance.onstart = () => setRobotState('speaking');
    utterance.onend = () => setRobotState('success');
    utterance.onerror = () => setRobotState('idle');
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeechAndFetch() {
    abortRef.current?.abort();
    abortRef.current = null;
    window.speechSynthesis?.cancel();
    setRobotState('idle');
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg].slice(-6).map((m) => ({
      role: m.role === 'user' ? ('user' as const) : ('assistant' as const),
      content: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setRobotState('thinking');
    setVoiceNotice(null);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          pathname,
          language: lang,
          history: nextHistory,
        }),
      });
      const json = (await res.json()) as {
        reply?: string;
        error?: string;
        matches?: { title: string; domain: string; href: string }[];
      };
      if (!res.ok || !json.reply) {
        setRobotState('retry');
        setMessages((prev) => [
          ...prev,
          {
            id: `r-${Date.now()}`,
            role: 'robot',
            text: json.error ?? 'Sorry, I could not respond right now. Please try again.',
          },
        ]);
        return;
      }

      setRobotState('success');
      setMessages((prev) => [
        ...prev,
        {
          id: `r-${Date.now()}`,
          role: 'robot',
          text: json.reply!,
          matches: json.matches,
        },
      ]);
      speakText(json.reply);
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') {
        setRobotState('idle');
        return;
      }
      setRobotState(navigator.onLine ? 'retry' : 'offline');
      setMessages((prev) => [
        ...prev,
        {
          id: `r-${Date.now()}`,
          role: 'robot',
          text: 'Network error while reaching the assistant. Text navigation links remain available below.',
        },
      ]);
    } finally {
      abortRef.current = null;
    }
  }

  function toggleVoiceInput() {
    setVoiceNotice(null);
    if (robotState === 'listening') {
      recognitionRef.current?.stop();
      setRobotState('idle');
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition ?? win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceNotice(
        'Voice input is not supported in this browser. Please type your question below.',
      );
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? '';
      if (transcript) {
        setInput(transcript);
        void sendMessage(transcript);
      }
    };
    recognition.onerror = () => {
      setRobotState('retry');
      setVoiceNotice(
        'Microphone permission was denied or unavailable. You can use text chat instead.',
      );
    };
    recognition.onend = () => {
      setRobotState((prev) => (prev === 'listening' ? 'idle' : prev));
    };

    recognitionRef.current = recognition;
    setRobotState('listening');
    recognition.start();
  }

  return (
    <div className="no-print fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <section
          role="dialog"
          aria-label="Nexviora AI Guide"
          className="flex h-[510px] max-h-[82vh] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--nx-navy)] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src="/images/robot-guide.jpg"
                alt="Nexviora friendly robot-girl learning companion"
                className="h-9 w-9 rounded-full border border-[var(--nx-muted-blue)] object-cover"
              />
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-sm font-semibold">
                  <span>Nexviora Guide</span>
                  <Heart className="h-3.5 w-3.5 fill-current text-pink-300" aria-hidden="true" />
                </p>
                <p className="truncate text-[11px] text-slate-300">
                  {STATE_LABELS[robotState]}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  stopSpeechAndFetch();
                  setMessages([INITIAL_MSG]);
                }}
                aria-label="Clear chat history"
                className="rounded-lg p-1.5 hover:bg-[var(--nx-slate)]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!muted) window.speechSynthesis?.cancel();
                  setMuted((m) => !m);
                }}
                aria-label={muted ? 'Unmute robot voice' : 'Mute robot voice'}
                className="rounded-lg p-1.5 hover:bg-[var(--nx-slate)]"
              >
                {muted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeechAndFetch();
                  recognitionRef.current?.stop();
                  setOpen(false);
                }}
                aria-label="Close robot guide"
                className="rounded-lg p-1.5 hover:bg-[var(--nx-slate)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Per-chat language switch */}
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-[11px]">
            <span className="text-[var(--fg-muted)]">Language:</span>
            <div className="flex gap-1">
              {(
                [
                  { key: 'en', label: 'English' },
                  { key: 'tanglish', label: 'Tanglish' },
                  { key: 'ta', label: 'தமிழ்' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setLang(item.key)}
                  className={cn(
                    'rounded-md px-2 py-0.5 font-medium',
                    lang === item.key
                      ? 'bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                      : 'text-[var(--fg-muted)] hover:text-[var(--fg)]',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm"
            aria-live="polite"
          >
            {messages.map((msg) => (
              <div key={msg.id} className="space-y-1.5">
                <div
                  className={
                    msg.role === 'user'
                      ? 'ml-8 rounded-2xl rounded-br-sm bg-[var(--accent-career)] px-3.5 py-2.5 text-[var(--accent-career-fg)]'
                      : 'mr-6 whitespace-pre-line rounded-2xl rounded-bl-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[var(--fg)]'
                  }
                >
                  {msg.text}
                </div>
                {msg.matches && msg.matches.length > 0 && (
                  <div className="mr-6 flex flex-wrap gap-1.5 pl-1">
                    {msg.matches.map((m) => (
                      <Link
                        key={m.href}
                        href={m.href}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 text-[11px] font-medium hover:underline"
                      >
                        {m.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {voiceNotice && (
              <p
                role="status"
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-xs text-[var(--fg-muted)]"
              >
                {voiceNotice}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] bg-[var(--bg)] px-3 py-2">
            {[
              { href: '/domains', label: '12 Domains' },
              { href: '/quizzes', label: 'Aptitude Quiz' },
              { href: '/battle', label: '2P Battle' },
              { href: '/login', label: 'Login' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-medium hover:bg-[var(--surface-muted)]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-1.5 border-t border-[var(--border)] bg-[var(--surface)] p-2.5"
          >
            <Button
              type="button"
              variant={robotState === 'listening' ? 'primary' : 'outline'}
              size="sm"
              onClick={toggleVoiceInput}
              aria-label={
                robotState === 'listening'
                  ? 'Stop voice input'
                  : 'Start voice input (asks microphone permission)'
              }
            >
              {robotState === 'listening' ? (
                <MicOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Mic className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any course or quiz…"
              aria-label="Ask Nexviora Guide"
              className="h-9 flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-xs text-[var(--fg)] focus:border-[var(--accent-career)] focus:outline-none"
            />
            {robotState === 'thinking' || robotState === 'speaking' ? (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                aria-label="Stop response"
                onClick={stopSpeechAndFetch}
              >
                <Square className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button type="submit" size="sm" aria-label="Send message">
                <Send className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Hide Nexviora AI guide' : 'Open Nexviora AI guide'}
        aria-expanded={open}
        className="group flex items-center gap-2 rounded-full border-2 border-[var(--nx-muted-blue)] bg-[var(--nx-navy)] p-1.5 pr-4 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 motion-safe:animate-none"
      >
        <img
          src="/images/robot-guide.jpg"
          alt="Nexviora Robot Guide mascot"
          className="h-10 w-10 rounded-full border border-white/80 object-cover"
        />
        <span>{open ? 'Hide Guide' : 'Ask Guide'}</span>
      </button>
    </div>
  );
}
