import {
  DIFFICULTY_SECONDS_PER_QUESTION,
  getQuestionsForProfile,
  shuffleArray,
  type AptitudeQuestion,
} from '@/data/aptitude-bank';
import { getCourseEnrichment } from '@/data/course-enrichment';

export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export type SafeQuizQuestion = {
  id: string;
  topic: string;
  difficulty: QuizDifficulty;
  prompt: string;
  options: string[];
};

export type StoredQuizAttempt = {
  id: string;
  courseSlug: string;
  courseTitle: string;
  difficulty: QuizDifficulty;
  startedAt: number;
  expiresAt: number;
  durationSeconds: number;
  questions: {
    question: AptitudeQuestion;
    shuffledOptions: string[];
  }[];
  answers: Record<string, string>;
  focusLossCount: number;
  submittedAt: number | null;
  score: number;
  maxScore: number;
  percent: number;
};

const globalAttempts = globalThis as unknown as {
  __ssQuizAttempts?: Map<string, StoredQuizAttempt>;
};
const attemptsStore = (globalAttempts.__ssQuizAttempts ??= new Map<
  string,
  StoredQuizAttempt
>());

export function createQuizAttempt(
  courseSlug: string,
  difficulty: QuizDifficulty,
): StoredQuizAttempt | null {
  const enrichment = getCourseEnrichment(courseSlug);
  if (!enrichment) return null;

  const pool = getQuestionsForProfile(enrichment.aptitudeProfile);
  const selected = shuffleArray(pool);
  const secondsPerQ = DIFFICULTY_SECONDS_PER_QUESTION[difficulty];
  const durationSeconds = selected.length * secondsPerQ;
  const now = Date.now();
  const id = `qa-${now}-${Math.random().toString(36).slice(2, 8)}`;

  const attempt: StoredQuizAttempt = {
    id,
    courseSlug: enrichment.slug,
    courseTitle: enrichment.title,
    difficulty,
    startedAt: now,
    expiresAt: now + durationSeconds * 1000,
    durationSeconds,
    questions: selected.map((q) => ({
      question: q,
      shuffledOptions: shuffleArray(q.options),
    })),
    answers: {},
    focusLossCount: 0,
    submittedAt: null,
    score: 0,
    maxScore: selected.length,
    percent: 0,
  };

  attemptsStore.set(id, attempt);
  return attempt;
}

export function getQuizAttempt(id: string): StoredQuizAttempt | null {
  return attemptsStore.get(id) ?? null;
}

export function toSafeAttemptPayload(attempt: StoredQuizAttempt) {
  return {
    id: attempt.id,
    courseSlug: attempt.courseSlug,
    courseTitle: attempt.courseTitle,
    difficulty: attempt.difficulty,
    startedAt: attempt.startedAt,
    expiresAt: attempt.expiresAt,
    durationSeconds: attempt.durationSeconds,
    submittedAt: attempt.submittedAt,
    answers: attempt.answers,
    questions: attempt.questions.map(
      (item): SafeQuizQuestion => ({
        id: item.question.id,
        topic: item.question.topic,
        difficulty: item.question.difficulty,
        prompt: item.question.prompt,
        options: item.shuffledOptions,
      }),
    ),
  };
}

export function saveAttemptAnswer(
  attemptId: string,
  questionId: string,
  selectedOption: string,
): StoredQuizAttempt | null {
  const attempt = attemptsStore.get(attemptId);
  if (!attempt || attempt.submittedAt !== null) return null;
  if (attempt.questions.some((q) => q.question.id === questionId)) {
    attempt.answers[questionId] = selectedOption;
  }
  return attempt;
}

export function submitQuizAttempt(
  attemptId: string,
  focusLossCount = 0,
): StoredQuizAttempt | null {
  const attempt = attemptsStore.get(attemptId);
  if (!attempt) return null;
  if (attempt.submittedAt !== null) return attempt;

  let score = 0;
  for (const item of attempt.questions) {
    if (attempt.answers[item.question.id] === item.question.correctAnswer) {
      score += 1;
    }
  }

  attempt.focusLossCount = Math.max(attempt.focusLossCount, focusLossCount);
  attempt.score = score;
  attempt.maxScore = attempt.questions.length;
  attempt.percent =
    attempt.maxScore > 0 ? Math.round((score / attempt.maxScore) * 100) : 0;
  attempt.submittedAt = Date.now();
  return attempt;
}

export function toAttemptResultPayload(attempt: StoredQuizAttempt) {
  if (attempt.submittedAt === null) {
    return null;
  }
  return {
    id: attempt.id,
    courseSlug: attempt.courseSlug,
    courseTitle: attempt.courseTitle,
    difficulty: attempt.difficulty,
    score: attempt.score,
    maxScore: attempt.maxScore,
    percent: attempt.percent,
    passed: attempt.percent >= 70,
    submittedAt: attempt.submittedAt,
    focusLossCount: attempt.focusLossCount,
    breakdown: attempt.questions.map((item) => {
      const selected = attempt.answers[item.question.id] ?? null;
      return {
        id: item.question.id,
        topic: item.question.topic,
        prompt: item.question.prompt,
        selectedAnswer: selected,
        correctAnswer: item.question.correctAnswer,
        isCorrect: selected === item.question.correctAnswer,
        explanation: item.question.explanation,
      };
    }),
  };
}
