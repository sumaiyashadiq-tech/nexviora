import {
  getQuestionsForProfile,
  shuffleArray,
  type AptitudeQuestion,
} from '@/data/aptitude-bank';
import { getCourseEnrichment } from '@/data/course-enrichment';

export const BATTLE_SCORING_RULES = {
  correctPoints: 100,
  maxTimeBonusPerQuestion: 30,
  completionBonus: 50,
  questionTimeSeconds: 30,
};

export type BattlePlayer = {
  id: string;
  displayName: string;
  ready: boolean;
  questionOrder: { question: AptitudeQuestion; shuffledOptions: string[] }[];
  answers: Record<string, { answer: string; elapsedMs: number; correct: boolean; points: number }>;
  totalScore: number;
  correctCount: number;
  totalElapsedMs: number;
  finishedAt: number | null;
};

export type BattleRoom = {
  code: string;
  courseSlug: string;
  courseTitle: string;
  createdAt: number;
  expiresAt: number;
  status: 'waiting' | 'active' | 'finished';
  players: BattlePlayer[];
};

const globalBattles = globalThis as unknown as {
  __ssBattleRooms?: Map<string, BattleRoom>;
};
const roomsStore = (globalBattles.__ssBattleRooms ??= new Map<string, BattleRoom>());

function generateInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)]!;
  }
  return code;
}

function buildPlayerOrder(courseSlug: string) {
  const enrichment = getCourseEnrichment(courseSlug);
  const pool = enrichment ? getQuestionsForProfile(enrichment.aptitudeProfile) : [];
  const picked = shuffleArray(pool).slice(0, Math.min(4, pool.length));
  return picked.map((question) => ({
    question,
    shuffledOptions: shuffleArray(question.options),
  }));
}

export function createBattleRoom(
  courseSlug: string,
  playerId: string,
  displayName: string,
): BattleRoom | null {
  const enrichment = getCourseEnrichment(courseSlug);
  if (!enrichment) return null;

  let code = generateInviteCode();
  while (roomsStore.has(code)) {
    code = generateInviteCode();
  }

  const now = Date.now();
  const room: BattleRoom = {
    code,
    courseSlug: enrichment.slug,
    courseTitle: enrichment.title,
    createdAt: now,
    expiresAt: now + 30 * 60 * 1000, // 30-minute invite window
    status: 'waiting',
    players: [
      {
        id: playerId,
        displayName,
        ready: true,
        questionOrder: buildPlayerOrder(enrichment.slug),
        answers: {},
        totalScore: 0,
        correctCount: 0,
        totalElapsedMs: 0,
        finishedAt: null,
      },
    ],
  };

  roomsStore.set(code, room);
  return room;
}

export function getBattleRoom(code: string): BattleRoom | null {
  const normalized = code.trim().toUpperCase();
  const room = roomsStore.get(normalized);
  if (!room) return null;
  return room;
}

export function joinBattleRoom(
  code: string,
  playerId: string,
  displayName: string,
): { ok: true; room: BattleRoom } | { ok: false; error: string } {
  const room = getBattleRoom(code);
  if (!room) return { ok: false, error: 'Battle room not found.' };
  if (Date.now() > room.expiresAt) return { ok: false, error: 'Invite code has expired.' };

  const existing = room.players.find((p) => p.id === playerId);
  if (existing) {
    return { ok: true, room };
  }
  if (room.players.length >= 2) {
    return { ok: false, error: 'This battle room already has two players.' };
  }

  const hostQuestions = room.players[0]?.questionOrder ?? buildPlayerOrder(room.courseSlug);

  room.players.push({
    id: playerId,
    displayName,
    ready: true,
    questionOrder: hostQuestions.map((item) => ({
      question: item.question,
      shuffledOptions: [...item.shuffledOptions],
    })),
    answers: {},
    totalScore: 0,
    correctCount: 0,
    totalElapsedMs: 0,
    finishedAt: null,
  });

  room.status = 'active';
  return { ok: true, room };
}

export function submitBattleAnswer(
  code: string,
  playerId: string,
  questionId: string,
  selectedAnswer: string,
  elapsedMs: number,
): { ok: true; room: BattleRoom } | { ok: false; error: string } {
  const room = getBattleRoom(code);
  if (!room) return { ok: false, error: 'Room not found.' };
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return { ok: false, error: 'Player is not in this room.' };

  const item = player.questionOrder.find((q) => q.question.id === questionId);
  if (!item) return { ok: false, error: 'Question not assigned to player.' };
  if (player.answers[questionId]) return { ok: true, room };

  const clampedMs = Math.max(500, Math.min(elapsedMs, BATTLE_SCORING_RULES.questionTimeSeconds * 1000));
  const correct = selectedAnswer === item.question.correctAnswer;
  const speedRatio =
    1 - clampedMs / (BATTLE_SCORING_RULES.questionTimeSeconds * 1000);
  const timeBonus = correct
    ? Math.round(BATTLE_SCORING_RULES.maxTimeBonusPerQuestion * Math.max(0, speedRatio))
    : 0;
  const points = correct ? BATTLE_SCORING_RULES.correctPoints + timeBonus : 0;

  player.answers[questionId] = {
    answer: selectedAnswer,
    elapsedMs: clampedMs,
    correct,
    points,
  };
  player.totalScore += points;
  if (correct) player.correctCount += 1;
  player.totalElapsedMs += clampedMs;

  if (Object.keys(player.answers).length >= player.questionOrder.length && !player.finishedAt) {
    player.totalScore += BATTLE_SCORING_RULES.completionBonus;
    player.finishedAt = Date.now();
  }

  if (room.players.length === 2 && room.players.every((p) => p.finishedAt !== null)) {
    room.status = 'finished';
  }

  return { ok: true, room };
}

export function getSafeBattleState(room: BattleRoom, viewerPlayerId: string | null) {
  let winnerId: string | 'tie' | null = null;
  if (room.status === 'finished' && room.players.length === 2) {
    const [a, b] = room.players as [BattlePlayer, BattlePlayer];
    if (a.totalScore > b.totalScore) winnerId = a.id;
    else if (b.totalScore > a.totalScore) winnerId = b.id;
    else if (a.correctCount > b.correctCount) winnerId = a.id;
    else if (b.correctCount > a.correctCount) winnerId = b.id;
    else if (a.totalElapsedMs < b.totalElapsedMs) winnerId = a.id;
    else if (b.totalElapsedMs < a.totalElapsedMs) winnerId = b.id;
    else winnerId = 'tie';
  }

  const viewer = room.players.find((p) => p.id === viewerPlayerId) ?? null;

  return {
    code: room.code,
    courseSlug: room.courseSlug,
    courseTitle: room.courseTitle,
    status: room.status,
    expiresAt: room.expiresAt,
    scoringRules: BATTLE_SCORING_RULES,
    winnerId,
    players: room.players.map((p) => ({
      id: p.id,
      displayName: p.displayName,
      answeredCount: Object.keys(p.answers).length,
      totalQuestions: p.questionOrder.length,
      totalScore: p.totalScore,
      correctCount: p.correctCount,
      totalElapsedMs: p.totalElapsedMs,
      finished: p.finishedAt !== null,
    })),
    viewerQuestions: viewer
      ? viewer.questionOrder.map((q) => ({
          id: q.question.id,
          topic: q.question.topic,
          prompt: q.question.prompt,
          options: q.shuffledOptions,
          answered: Boolean(viewer.answers[q.question.id]),
        }))
      : [],
  };
}
