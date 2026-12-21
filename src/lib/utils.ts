import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type LearningTrack =
  | 'career'
  | 'ai_fundamentals'
  | 'ai_tools'
  | 'ai_career_workflows';

export const TRACK_METADATA: Record<
  LearningTrack,
  {
    label: string;
    academy: 'Career Academy' | 'AI Learning Academy';
    shortLabel: string;
    description: string;
  }
> = {
  career: {
    label: 'Non-Coding Career Paths',
    academy: 'Career Academy',
    shortLabel: 'Career Track',
    description:
      'Role-ready training for non-coding career paths. Coding expectations vary by employer and team.',
  },
  ai_fundamentals: {
    label: 'AI Fundamentals & Behind the Scenes',
    academy: 'AI Learning Academy',
    shortLabel: 'AI Fundamentals',
    description:
      'Core AI concepts, models, tokens, limitations, hallucinations, and responsible AI.',
  },
  ai_tools: {
    label: 'AI Tools Mastery',
    academy: 'AI Learning Academy',
    shortLabel: 'AI Tools',
    description:
      'Practical hands-on use of modern AI writing, research, design, and automation tools.',
  },
  ai_career_workflows: {
    label: 'AI-Assisted Non-Coding Careers',
    academy: 'AI Learning Academy',
    shortLabel: 'AI Workflows',
    description:
      'Applying AI responsibly in PM, business analysis, recruitment, content, and operations.',
  },
};

export function isAiTrack(track: string): boolean {
  return (
    track === 'ai_fundamentals' ||
    track === 'ai_tools' ||
    track === 'ai_career_workflows'
  );
}
