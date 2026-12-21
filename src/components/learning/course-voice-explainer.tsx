'use client';

import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { CourseEnrichment } from '@/data/course-enrichment';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { selectVoiceForLanguage } from '@/lib/voice-utils';

type Lang = 'en' | 'tanglish' | 'ta';

function buildScript(enrichment: CourseEnrichment, lang: Lang): string {
  const skills = enrichment.requiredSkills.join(', ');
  const roles = enrichment.illustrativeRoles.slice(0, 3).join(', ');
  if (lang === 'tanglish') {
    return `${enrichment.title} pathi simple-ah therinjikalaam. ${enrichment.tanglishGuide.intro} ${enrichment.tanglishGuide.simpleExplanation} Main skills: ${skills}. Related roles: ${roles}. Prerequisites: ${enrichment.prerequisites} Next step: Tanglish guide print panni revise pannitu, aptitude quiz try pannunga.`;
  }
  if (lang === 'ta') {
    return `${enrichment.title} பாடநெறி விளக்கம். இந்தப் பாடநெறி ${enrichment.domain} துறையில் முக்கியத் திறன்களான ${skills} ஆகியவற்றை கற்பிக்கிறது. தொடர்புடைய பணிகள்: ${roles}. முன் தேவை: நிரலாக்க அறிவு தேவையில்லை. அடுத்த படி: பாடநெறி வழிகாட்டியைப் படித்து வினாடி வினாவை முயற்சிக்கவும்.`;
  }
  return `Welcome to ${enrichment.title}, part of the ${enrichment.domain} domain on Nexviora. ${enrichment.audience} Core skills covered include ${skills}. Illustrative related roles include ${roles}. Prerequisites: ${enrichment.prerequisites} There are ${enrichment.roadmapModules.length} roadmap modules ending with a portfolio project (${enrichment.portfolioGuide.projectTitle}) and a timed aptitude quiz.`;
}

export function CourseVoiceExplainer({
  enrichment,
}: {
  enrichment: CourseEnrichment;
}) {
  const [lang, setLang] = useState<Lang>('en');
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [state, setState] = useState<'idle' | 'playing' | 'paused' | 'unsupported'>('idle');

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const script = buildScript(enrichment, lang);

  function play() {
    setVoiceNotice(null);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setState('unsupported');
      return;
    }
    if (state === 'paused') {
      window.speechSynthesis.resume();
      setState('playing');
      return;
    }
    const selection = selectVoiceForLanguage(lang);
    setVoiceNotice(selection.notice);
    if (!selection.available && lang === 'ta') {
      setState('idle');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(script);
    if (selection.voice) utterance.voice = selection.voice;
    utterance.lang = selection.bcp47;
    utterance.rate = 0.98;
    utterance.onend = () => setState('idle');
    utterance.onerror = () => setState('idle');
    window.speechSynthesis.speak(utterance);
    setState('playing');
  }

  function pause() {
    window.speechSynthesis?.pause();
    setState('paused');
  }

  function stop() {
    window.speechSynthesis?.cancel();
    setState('idle');
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Volume2 className="h-4 w-4 text-[var(--accent-career)]" aria-hidden="true" />
          <h2 className="text-sm font-semibold">Explain this course (Voice + Captions)</h2>
        </div>
        <div className="flex gap-1" role="group" aria-label="Explanation language">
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
              onClick={() => {
                stop();
                setLang(item.key);
              }}
              className={cn(
                'rounded-md border px-2.5 py-1 text-[11px] font-medium',
                lang === item.key
                  ? 'border-transparent bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)]',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="rounded-xl bg-[var(--bg)] p-3 text-xs leading-relaxed text-[var(--fg-muted)]">
        {script}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {state !== 'playing' ? (
          <Button type="button" size="sm" onClick={play}>
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{state === 'paused' ? 'Resume' : 'Play explanation'}</span>
          </Button>
        ) : (
          <Button type="button" size="sm" variant="secondary" onClick={pause}>
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pause</span>
          </Button>
        )}
        <Button type="button" size="sm" variant="outline" onClick={() => { stop(); play(); }}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Replay</span>
        </Button>
        {state !== 'idle' && (
          <Button type="button" size="sm" variant="ghost" onClick={stop}>
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Stop</span>
          </Button>
        )}
      </div>

      <p className="text-[11px] text-[var(--fg-muted)]">
        {voiceNotice
          ? voiceNotice
          : state === 'unsupported'
            ? 'Browser text-to-speech is not supported here. Read the transcript above.'
            : 'Voice automatically matches your selected language (English, Tanglish, or Tamil when installed on your device).'}
      </p>
    </div>
  );
}
