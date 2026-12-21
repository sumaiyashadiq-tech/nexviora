'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { LearningLang, SkillGuide } from '@/lib/skill-guide-builder';
import { selectVoiceForLanguage } from '@/lib/voice-utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const LANG_KEY = 'nexviora-language';
const LANG_EVENT = 'nexviora-language-change';

function subscribeLang(cb: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', cb);
  window.addEventListener(LANG_EVENT, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(LANG_EVENT, cb);
  };
}

function getLangSnapshot(): LearningLang {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'tanglish' || saved === 'ta') return saved;
  } catch {
    // ignore
  }
  return 'en';
}

function getServerLangSnapshot(): LearningLang {
  return 'en';
}

const LANG_OPTIONS: { key: LearningLang; label: string }[] = [
  { key: 'en', label: 'English' },
  { key: 'tanglish', label: 'Tanglish' },
  { key: 'ta', label: 'தமிழ் (Tamil)' },
];

export function SkillDetailClient({ guide }: { guide: SkillGuide }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getServerLangSnapshot,
  );
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function changeLang(next: LearningLang) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setPaused(false);
    setVoiceNotice(null);
    try {
      window.localStorage.setItem(LANG_KEY, next);
      window.dispatchEvent(new Event(LANG_EVENT));
    } catch {
      // ignore
    }
  }

  function speakText(text: string) {
    setVoiceNotice(null);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceNotice('Voice playback is not supported in this browser. Read the full text below.');
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const { voice, notice, available } = selectVoiceForLanguage(lang);

    if (!available) {
      setVoiceNotice(
        notice ??
          'No matching speech voice is installed on this device. Showing full text only.',
      );
      setSpeaking(false);
      setPaused(false);
      return;
    }

    if (notice) {
      setVoiceNotice(notice);
    }

    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = lang === 'tanglish' ? 'en-IN' : 'en-US';
    }
    utterance.rate = lang === 'en' ? 1 : 0.94;
    utterance.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };

    synth.speak(utterance);
    setSpeaking(true);
    setPaused(false);
  }

  function togglePause() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    if (paused) {
      synth.resume();
      setPaused(false);
    } else {
      synth.pause();
      setPaused(true);
    }
  }

  function stopVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  }

  const fullScript = [
    guide.name,
    guide.summary[lang],
    guide.whyItMatters[lang],
    ...guide.modules.map((m) => `${m.title[lang]}. ${m.content[lang]}`),
  ].join(' ');

  return (
    <div className="space-y-6">
      {/* Language Switcher & Voice Bar */}
      <section className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill language">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={lang === opt.key}
                onClick={() => changeLang(opt.key)}
                className={cn(
                  'rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors',
                  lang === opt.key
                    ? 'bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                    : 'bg-[var(--surface-muted)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="sm" onClick={() => speakText(fullScript)}>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{speaking ? 'Replay Full Audio' : 'Listen to Full Guide'}</span>
            </Button>
            {speaking && (
              <>
                <Button type="button" size="sm" variant="outline" onClick={togglePause}>
                  {paused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{paused ? 'Resume' : 'Pause'}</span>
                </Button>
                <Button type="button" size="sm" variant="outline" onClick={() => speakText(fullScript)}>
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay</span>
                </Button>
                <Button type="button" size="sm" variant="outline" onClick={stopVoice}>
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Stop</span>
                </Button>
              </>
            )}
          </div>
        </div>

        {voiceNotice && (
          <p className="flex items-start gap-2 rounded-lg bg-[var(--surface-muted)] px-3 py-2 text-xs text-[var(--fg-muted)]">
            <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{voiceNotice}</span>
          </p>
        )}
      </section>

      {/* Hero Summary */}
      <section className="nx-fade-in space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <Badge tone="career">Standalone Skill Guide · {guide.modules.length} Modules</Badge>
        <h1 className="text-3xl font-bold tracking-tight">{guide.name}</h1>
        <p className="text-sm leading-relaxed">{guide.summary[lang]}</p>
        <div className="grid gap-4 border-t border-[var(--border)] pt-4 md:grid-cols-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Why It Matters
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
              {guide.whyItMatters[lang]}
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Where It Is Used
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
              {guide.whereUsed[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* What You Can Do After Learning */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
        <h2 className="text-lg font-semibold">What You Will Be Able To Do</h2>
        <ul className="space-y-2 text-sm">
          {guide.afterLearning[lang].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4 Structured Modules */}
      <div className="space-y-4">
        {guide.modules.map((mod) => (
          <section
            key={mod.number}
            className="nx-card-lift space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <Badge tone="neutral">Module {mod.number} of {guide.modules.length}</Badge>
                <h2 className="text-xl font-bold">{mod.title[lang]}</h2>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => speakText(`${mod.title[lang]}. ${mod.content[lang]}. ${mod.example[lang]}`)}
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play Module Audio</span>
              </Button>
            </div>
            <p className="text-sm leading-relaxed">{mod.content[lang]}</p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--fg-muted)]">
              {mod.points[lang].map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-xs leading-relaxed">
              {mod.example[lang]}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
