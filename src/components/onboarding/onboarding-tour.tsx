'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type GuideLanguage = 'en' | 'tanglish' | 'ta';

const LANG_KEY = 'nexviora-language';
const TOUR_DONE_KEY = 'nexviora-tour-done';
const LANG_EVENT = 'nexviora-lang-change';

const TOUR_STEPS: Record<
  GuideLanguage,
  { title: string; body: string; targetLabel: string }[]
> = {
  en: [
    {
      title: 'Welcome to Nexviora!',
      body: 'Your learning companion for non-coding career skills and practical AI education. Let us take a quick 4-step tour.',
      targetLabel: 'Overview',
    },
    {
      title: 'Explore 12 Domains & 115 Courses',
      body: 'Tap "12 Domains" in the sidebar to browse every course by domain, open detailed outlines, and share courses with peers.',
      targetLabel: 'Navigation: 12 Domains',
    },
    {
      title: 'Practice Quizzes & 2P Battles',
      body: 'Open "Aptitude Quiz" for randomized, timed, server-scored questions or "2P Battle" to challenge a friend using an invite code.',
      targetLabel: 'Navigation: Aptitude Quiz & 2P Battle',
    },
    {
      title: 'AI Companion & Voice Explanations',
      body: 'Tap "Ask Guide" in the bottom-right corner anytime for help, or use the "Explain this course" play button on any course page.',
      targetLabel: 'Floating AI Guide',
    },
  ],
  tanglish: [
    {
      title: 'Nexviora-ku Vanakkam!',
      body: 'Non-coding career skills matrum practical AI kathukka unga friendly learning companion. Oru chinna 4-step tour paakalaam.',
      targetLabel: 'Overview',
    },
    {
      title: '12 Domains & 115 Courses',
      body: 'Sidebar-la "12 Domains" tap panni ovvoru course outline, Tanglish guide, career evidence ellam easy-ah paakalaam.',
      targetLabel: 'Navigation: 12 Domains',
    },
    {
      title: 'Aptitude Quiz & 2P Battle',
      body: '"Aptitude Quiz"-la randomized timed questions practice pannunga. "2P Battle"-la friends kooda invite code vechu compete pannunga.',
      targetLabel: 'Navigation: Aptitude Quiz & 2P Battle',
    },
    {
      title: 'AI Guide & Course Voice Explainer',
      body: 'Bottom-right "Ask Guide" click panni doubts kelunga. Course page-la Play button press panni Tanglish-la full explanation kelunga.',
      targetLabel: 'Floating AI Guide',
    },
  ],
  ta: [
    {
      title: 'Nexviora-விற்கு வரவேற்கிறோம்!',
      body: 'நான்-கோடிங் தொழில் திறன்கள் மற்றும் AI கல்வியை எளிதாகக் கற்க உங்கள் துணை. சுருக்கமான 4-படி வழிகாட்டியைப் பார்ப்போம்.',
      targetLabel: 'அறிமுகம்',
    },
    {
      title: '12 துறைகள் & 115 பாடநெறிகள்',
      body: 'பக்கவாட்டு மெனுவில் "12 Domains" என்பதைத் தட்டி அனைத்து பாடநெறிகளையும், வழிகாட்டிகளையும் பார்க்கலாம்.',
      targetLabel: 'வழிசெலுத்தல்: 12 Domains',
    },
    {
      title: 'வினாடி வினா & 2P போட்டி',
      body: 'நேரக் கட்டுப்பாட்டுடன் கூடிய "Aptitude Quiz" மற்றும் நண்பர்களுடன் விளையாடும் "2P Battle" ஆகியவற்றை முயற்சிக்கவும்.',
      targetLabel: 'வழிசெலுத்தல்: Quiz & Battle',
    },
    {
      title: 'AI வழிகாட்டி & குரல் விளக்கம்',
      body: 'எந்த நேரத்திலும் கீழ் வலது மூலையில் உள்ள "Ask Guide" பொத்தானைப் பயன்படுத்தி உதவி பெறலாம்.',
      targetLabel: 'AI வழிகாட்டி',
    },
  ],
};

function subscribeLang(cb: () => void) {
  window.addEventListener(LANG_EVENT, cb);
  return () => window.removeEventListener(LANG_EVENT, cb);
}

function getLangSnapshot(): GuideLanguage {
  try {
    const val = localStorage.getItem(LANG_KEY);
    if (val === 'en' || val === 'tanglish' || val === 'ta') return val;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function getLangServerSnapshot(): GuideLanguage {
  return 'en';
}

export function OnboardingTourLauncher() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(-1); // -1 = language chooser, 0..3 = tour steps
  const [muted, setMuted] = useState(false);
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot,
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        window.speechSynthesis?.cancel();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.speechSynthesis?.cancel();
    };
  }, [open]);

  function saveLanguage(next: GuideLanguage) {
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }

  function finishTour() {
    window.speechSynthesis?.cancel();
    try {
      localStorage.setItem(TOUR_DONE_KEY, 'true');
    } catch {
      // Ignore
    }
    setOpen(false);
    setStep(-1);
  }

  function speakCurrent(text: string, targetLang: GuideLanguage) {
    if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = targetLang === 'ta' ? 'ta-IN' : 'en-IN';
    window.speechSynthesis.speak(u);
  }

  const steps = TOUR_STEPS[lang];
  const current = step >= 0 ? steps[step] : null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setStep(-1);
          setOpen(true);
        }}
        aria-label="Open Nexviora guided tour and language settings"
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--fg)] transition-colors hover:bg-[var(--surface-muted)]"
      >
        <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Tour</span>
      </button>

      {open && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Nexviora Onboarding Guide"
        >
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--fg)] shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/robot-guide.jpg"
                  alt="Nexviora learning guide mascot"
                  className="h-11 w-11 rounded-full border border-[var(--border)] object-cover"
                />
                <div>
                  <p className="text-sm font-bold">Nexviora Onboarding</p>
                  <p className="text-xs text-[var(--fg-muted)]">
                    {step === -1
                      ? 'Choose your preferred guide language'
                      : `Step ${step + 1} of ${steps.length} · ${current?.targetLabel}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={finishTour}
                aria-label="Skip and close onboarding tour"
                className="rounded-lg p-1 text-[var(--fg-muted)] hover:bg-[var(--surface-muted)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {step === -1 ? (
              <div className="space-y-4">
                <p className="text-sm text-[var(--fg-muted)]">
                  Select Tamil, Tanglish (Tamil in English letters), or English. You can change this anytime.
                </p>
                <div className="grid gap-2">
                  {(
                    [
                      { key: 'en', label: 'English', desc: 'Clear, simple English guidance' },
                      { key: 'tanglish', label: 'Tanglish', desc: 'Conversational Tamil in English letters' },
                      { key: 'ta', label: 'தமிழ் (Tamil)', desc: 'தெளிவான தமிழ் வழிகாட்டுதல்' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => saveLanguage(opt.key)}
                      className={cn(
                        'rounded-xl border px-4 py-3 text-left transition-colors',
                        lang === opt.key
                          ? 'border-[var(--accent-career)] bg-[var(--accent-career-soft)]'
                          : 'border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-muted)]',
                      )}
                    >
                      <p className="text-sm font-semibold">{opt.label}</p>
                      <p className="text-xs text-[var(--fg-muted)]">{opt.desc}</p>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between gap-2 pt-2">
                  <Button type="button" variant="outline" size="sm" onClick={finishTour}>
                    Skip tour
                  </Button>
                  <Button type="button" size="sm" onClick={() => setStep(0)}>
                    Start guided tour
                  </Button>
                </div>
              </div>
            ) : (
              current && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-2">
                    <h2 className="text-lg font-bold">{current.title}</h2>
                    <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                      {current.body}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => speakCurrent(`${current.title}. ${current.body}`, lang)}
                        disabled={muted}
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Play voice</span>
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        aria-label={muted ? 'Unmute guide voice' : 'Mute guide voice'}
                        onClick={() => {
                          if (!muted) window.speechSynthesis?.cancel();
                          setMuted((m) => !m);
                        }}
                      >
                        {muted ? (
                          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </Button>
                    </div>
                    <p className="text-[11px] text-[var(--fg-muted)]">
                      Audio plays only when clicked.
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        window.speechSynthesis?.cancel();
                        setStep((s) => Math.max(-1, s - 1));
                      }}
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back</span>
                    </Button>
                    {step < steps.length - 1 ? (
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          window.speechSynthesis?.cancel();
                          setStep((s) => s + 1);
                        }}
                      >
                        <span>Next</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    ) : (
                      <Button type="button" size="sm" onClick={finishTour}>
                        Finish tour
                      </Button>
                    )}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </>
  );
}
