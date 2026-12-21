'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import type { LearningLang } from '@/lib/skill-guide-builder';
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

export function TrilingualLessonExplorer({
  courseTitle,
  domainName,
}: {
  courseTitle: string;
  domainName: string;
}) {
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

  const content: Record<
    LearningLang,
    {
      badge: string;
      heading: string;
      intro: string;
      objectivesTitle: string;
      objectives: string[];
      stepsTitle: string;
      steps: { title: string; body: string }[];
      exampleTitle: string;
      example: string;
      mistakesTitle: string;
      mistakes: string[];
      recapTitle: string;
      recap: string;
    }
  > = {
    en: {
      badge: 'Complete Trilingual Lesson · English',
      heading: `Deep Teaching Guide: ${courseTitle}`,
      intro: `${courseTitle} belongs to the ${domainName} domain. Rather than memorizing short definitions, this guide walks you from core foundations through real-world execution so you understand why each concept exists, how professionals apply it daily, and how to practice it confidently.`,
      objectivesTitle: 'Learning Objectives',
      objectives: [
        `Explain the purpose, scope, and business value of ${courseTitle} in plain language.`,
        `Break real ${domainName} problems into clear, repeatable execution steps.`,
        `Identify common beginner mistakes early and verify outputs using a checklist.`,
        `Complete one portfolio-ready mini-project demonstrating practical mastery.`,
      ],
      stepsTitle: 'Step-by-Step Teaching (Foundational → Practical)',
      steps: [
        {
          title: '1. Foundations & Core Vocabulary',
          body: `Every team using ${courseTitle} shares standard terms, goals, and handoff documents. Start by clarifying the user problem, who consumes your output, and what measurable success looks like before opening any tool.`,
        },
        {
          title: '2. Gathering Clean Inputs & Context',
          body: `Accurate work starts with reliable inputs. Check for missing details, duplicate records, unclear requirements, or conflicting stakeholder assumptions before building your draft.`,
        },
        {
          title: '3. Structured Execution & Documentation',
          body: `Divide your work into small reviewable stages. Record why you chose each approach so teammates and reviewers can understand, audit, and reuse your ${courseTitle} deliverable easily.`,
        },
        {
          title: '4. Quality Review & Real-World Delivery',
          body: `Test your output against realistic edge cases, gather brief peer feedback, and present conclusions with short headings and clear action items instead of long walls of text.`,
        },
      ],
      exampleTitle: 'Real-World Industry Scenario',
      example: `Imagine joining a mid-size team in Chennai or Bengaluru where a manager asks for a clear ${courseTitle} deliverable by Friday. A beginner starts by writing a 3-line goal statement, validating sample inputs on Day 1, sharing a rough draft mid-week for feedback, and presenting a clean final summary with next steps.`,
      mistakesTitle: 'Common Mistakes to Avoid',
      mistakes: [
        `Jumping straight into tools without clarifying the underlying goal.`,
        `Skipping documentation and review checks under deadline pressure.`,
        `Copying templates blindly without adapting them to the real context.`,
      ],
      recapTitle: 'Recap & Suggested Practice',
      recap: `Practice explaining ${courseTitle} aloud in 2 minutes using one definition, one real-world example, and one step-by-step workflow. Then attempt the Aptitude Quiz to verify your understanding.`,
    },
    tanglish: {
      badge: 'Complete Trilingual Lesson · Tanglish',
      heading: `Deep Teaching Guide: ${courseTitle} (Tanglish)`,
      intro: `${courseTitle} enbadhu ${domainName} domain-la romba mukkiyamana practical course. Short definition mattum manappadam pannama, basics-la irundhu real-world office work varaikum step-by-step purinjika indha detailed Tanglish guide help pannum.`,
      objectivesTitle: 'Indha Lesson Mudinja Udan Enna Theriyum',
      objectives: [
        `${courseTitle} enna, yen mukkiyam, and companies-la eppadi use panranga nu simple-ah explain panna mudiyum.`,
        `Real ${domainName} problems-a clear step-by-step workflow-ah pirika mudiyum.`,
        `Common beginner mistakes-a munnadiye kandupidichu checklist vachu verify panna mudiyum.`,
        `Portfolio-la vekkura madhiri oru neat starter mini-project ready panna mudiyum.`,
      ],
      stepsTitle: 'Step-by-Step Teaching (Basics → Real Work)',
      steps: [
        {
          title: '1. Foundations & Core Terms',
          body: `Tool open panrathuku munnadi, user problem enna, yaar indha output-a paaka poraanga, and success-a eppadi measure pannuvom nu clear-ah note pannunga.`,
        },
        {
          title: '2. Clean Inputs Collect Panradhu',
          body: `Inputs correct-ah irundhaa dhaan output correct-ah varum. Missing details, duplicates, illa unclear requirements irundhaa starting-laye clarify pannikonga.`,
        },
        {
          title: '3. Structured-ah Build & Document Pannunga',
          body: `Periya work-a chinna steps-ah pirichukonga. Ovvoru decision-kum "yen indha method eduthom" nu short note ezhudhi vacha team-ku romba useful-ah irukum.`,
        },
        {
          title: '4. Quality Check & Clear Presentation',
          body: `Final submit panrathuku munnadi edge cases check pannunga, peer review vaangunga, apram long paragraphs-ku badhil short bullet points-la present pannunga.`,
        },
      ],
      exampleTitle: 'Real-World Office Scenario',
      example: `Chennai illa Bengaluru office-la Friday-kulla oru ${courseTitle} deliverable venum nu manager kettaanga nu vachikonga. Day 1-la 3-line goal ezhudhi inputs check pannunga, mid-week-la rough draft kaati feedback vaangunga, apram Friday clean final summary + next steps kudunga.`,
      mistakesTitle: 'Avoid Panna Vendiya Common Mistakes',
      mistakes: [
        `Goal purinjikama direct-ah tool use panna start panradhu.`,
        `Deadline tension-la quality check & documentation skip panradhu.`,
        `Scenario purinjikama template-a blind-ah copy panradhu.`,
      ],
      recapTitle: 'Recap & Practice Tip',
      recap: `Oru definition, oru real-world example, and oru step-by-step workflow vachu ${courseTitle}-a 2 minutes satham-ah explain panni practice pannunga. Apram Aptitude Quiz try pannunga.`,
    },
    ta: {
      badge: 'முழுமையான மும்மொழிப் பாடம் · தமிழ்',
      heading: `விரிவான கற்றல் வழிகாட்டி: ${courseTitle}`,
      intro: `${courseTitle} என்பது ${domainName} துறையில் மிக முக்கியமான ஒரு நடைமுறைப் பாடமாகும். சுருக்கமான வரையறைகளை மட்டும் மனப்பாடம் செய்யாமல், அடிப்படைகளிலிருந்து உண்மையான பணியிடச் செயல்முறை வரை படிப்படியாகப் புரிந்து கொள்ள இந்த வழிகாட்டி உதவுகிறது.`,
      objectivesTitle: 'கற்றல் நோக்கங்கள்',
      objectives: [
        `${courseTitle} என்றால் என்ன, அதன் முக்கியத்துவம் என்ன என்பதைத் தெளிவாக விளக்க முடியும்.`,
        `${domainName} தொடர்பான சிக்கல்களைப் படிப்படியான செயல்முறைகளாகப் பிரிக்க முடியும்.`,
        `தொடக்க நிலை தவறுகளை முன்கூட்டியே கண்டறிந்து தரச் சரிபார்ப்பு செய்ய முடியும்.`,
        `போர்ட்ஃபோலியோவிற்கான ஒரு சிறிய நடைமுறைத் திட்டத்தை உருவாக்க முடியும்.`,
      ],
      stepsTitle: 'படிப்படியான கற்றல் (அடிப்படை → நடைமுறை)',
      steps: [
        {
          title: '1. அடிப்படைகள் மற்றும் முக்கிய சொற்கள்',
          body: `எந்தக் கருவியையும் பயன்படுத்தும் முன், தீர்க்க வேண்டிய பிரச்சனை என்ன, பயனர் யார் மற்றும் வெற்றியை எவ்வாறு அளவிடுவோம் என்பதைத் தெளிவாகக் குறித்துக் கொள்ளுங்கள்.`,
        },
        {
          title: '2. துல்லியமான தகவல்களைச் சேகரித்தல்',
          body: `நல்ல வெளியீட்டிற்குச் சரியான உள்ளீடுகள் அவசியம். விடுபட்ட தகவல்கள், நகல்கள் அல்லது தெளிவற்ற தேவைகள் இருந்தால் ஆரம்பத்திலேயே தெளிவுபடுத்தவும்.`,
        },
        {
          title: '3. ஒழுங்கமைக்கப்பட்ட செயல்பாடு & ஆவணப்படுத்தல்',
          body: `பெரிய பணியைச் சிறிய நிலைகளாகப் பிரிக்கவும். ஒவ்வொரு முடிவிற்கும் எளிய காரணம் குறித்து வைத்தால் குழுவினருக்குப் புரிந்துகொள்ள எளிதாக இருக்கும்.`,
        },
        {
          title: '4. தரச் சரிபார்ப்பு & தெளிவான வழங்கல்',
          body: `இறுதி வெளியீட்டைச் சமர்ப்பிக்கும் முன் சரிபார்த்து, சக ஊழியர்களின் கருத்தைப் பெற்று, சுருக்கமான புள்ளிகளுடன் தெளிவாக வழங்குங்கள்.`,
        },
      ],
      exampleTitle: 'நடைமுறைப் பணியிட எடுத்துக்காட்டு',
      example: `சென்னை அல்லது பெங்களூரு அலுவலகத்தில் வெள்ளிக்கிழமைக்குள் ஒரு ${courseTitle} வெளியீட்டை மேலாளர் கேட்டால், முதல் நாளில் இலக்கையும் தகவல்களையும் சரிபார்த்து, நடுவாரத்தில் வரைவு நகலைப் பகிர்ந்து கருத்துப் பெற்று, வெள்ளிக்கிழமை தெளிவான இறுதி அறிக்கையை வழங்குவதே சிறந்த முறையாகும்.`,
      mistakesTitle: 'தவிர்க்க வேண்டிய பொதுவான தவறுகள்',
      mistakes: [
        `இலக்கைப் புரிந்து கொள்ளாமல் நேரடியாகக் கருவிகளைப் பயன்படுத்துவது.`,
        `காலக்கெடு அழுத்தத்தில் தரச் சரிபார்ப்பையும் ஆவணப்படுத்தலையும் தவிர்ப்பது.`,
        `சூழலைப் புரியாமல் வார்ப்புருக்களை அப்படியே நகலெடுப்பது.`,
      ],
      recapTitle: 'மீள்பார்வை & பயிற்சி',
      recap: `ஒரு வரையறை, ஒரு நடைமுறை எடுத்துக்காட்டு மற்றும் படிப்படியான செயல்முறையுடன் ${courseTitle}-ஐ 2 நிமிடங்களில் விளக்கிப் பயிற்சி செய்யுங்கள். பின்னர் திறனாய்வு வினாடி வினாவை முயற்சிக்கவும்.`,
    },
  };

  const c = content[lang];
  const fullAudioScript = [
    c.heading,
    c.intro,
    ...c.steps.map((s) => `${s.title}. ${s.body}`),
    c.example,
    c.recap,
  ].join(' ');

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

  function playVoice() {
    setVoiceNotice(null);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceNotice('Voice playback is not supported in this browser. Read the complete lesson text below.');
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
    if (notice) setVoiceNotice(notice);

    const utterance = new SpeechSynthesisUtterance(fullAudioScript);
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
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  }

  function stopVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  }

  return (
    <section className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div className="space-y-1">
          <Badge tone="ai">{c.badge}</Badge>
          <h2 className="text-xl font-bold">{c.heading}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Lesson language">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={lang === opt.key}
                onClick={() => changeLang(opt.key)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                  lang === opt.key
                    ? 'bg-[var(--accent-career)] text-[var(--accent-career-fg)]'
                    : 'bg-[var(--surface-muted)] text-[var(--fg-muted)] hover:text-[var(--fg)]',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <Button type="button" size="sm" onClick={playVoice}>
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{speaking ? 'Replay Audio' : 'Listen'}</span>
          </Button>
          {speaking && (
            <>
              <Button type="button" size="sm" variant="outline" onClick={togglePause}>
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span>{paused ? 'Resume' : 'Pause'}</span>
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={playVoice}>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay</span>
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={stopVoice}>
                <Square className="h-3.5 w-3.5" />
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

      <p className="text-sm leading-relaxed">{c.intro}</p>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-2">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="h-4 w-4 text-[var(--accent-career)]" aria-hidden="true" />
          <span>{c.objectivesTitle}</span>
        </h3>
        <ul className="space-y-1.5 text-sm">
          {c.objectives.map((o) => (
            <li key={o} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-semibold">{c.stepsTitle}</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {c.steps.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-1.5"
            >
              <h4 className="text-sm font-semibold">{s.title}</h4>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">{s.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-1.5">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Lightbulb className="h-4 w-4 text-[var(--accent-career)]" aria-hidden="true" />
            <span>{c.exampleTitle}</span>
          </h3>
          <p className="text-xs leading-relaxed text-[var(--fg-muted)]">{c.example}</p>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 space-y-1.5">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <AlertCircle className="h-4 w-4 text-[var(--warning)]" aria-hidden="true" />
            <span>{c.mistakesTitle}</span>
          </h3>
          <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--fg-muted)]">
            {c.mistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-xl bg-[var(--accent-career-soft)] p-4 space-y-1">
        <h3 className="text-sm font-semibold">{c.recapTitle}</h3>
        <p className="text-xs leading-relaxed">{c.recap}</p>
      </div>
    </section>
  );
}
