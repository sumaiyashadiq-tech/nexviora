import { describe, expect, it } from 'vitest';
import {
  BROAD_DOMAINS,
  COURSE_ENRICHMENTS,
  getCourseEnrichment,
} from '@/data/course-enrichment';
import {
  createQuizAttempt,
  saveAttemptAnswer,
  submitQuizAttempt,
  toAttemptResultPayload,
  toSafeAttemptPayload,
} from '@/lib/quiz-engine';
import {
  createBattleRoom,
  getSafeBattleState,
  joinBattleRoom,
  submitBattleAnswer,
} from '@/lib/battle-engine';

import {
  AG_CATALOG_COURSES,
  AG_CATALOG_DOMAINS,
  getAgCourseBySlug,
  getAgDomainBySlug,
} from '@/data/ag-course-catalog';

describe('c:\\Users\\sumai\\AG exact 12-domain course catalogue', () => {
  it('contains exactly 12 domains and 115 unique courses matching COURSE_CATALOG.md', () => {
    expect(AG_CATALOG_DOMAINS).toHaveLength(12);
    expect(AG_CATALOG_COURSES).toHaveLength(115);
    const slugs = new Set(AG_CATALOG_COURSES.map((c) => c.slug));
    expect(slugs.size).toBe(115);
    expect(getAgDomainBySlug('data-analytics-business-intelligence')?.courses).toHaveLength(9);
    expect(getAgCourseBySlug('salesforce-administration')?.domainName).toBe(
      'CRM & Enterprise Tools',
    );
  });
});

describe('c:\\kit 13-domain / 21-course enrichment', () => {
  it('contains exactly 13 broad domains and 21 unique courses', () => {
    expect(BROAD_DOMAINS).toHaveLength(13);
    expect(COURSE_ENRICHMENTS).toHaveLength(21);
    const slugs = new Set(COURSE_ENRICHMENTS.map((c) => c.slug));
    expect(slugs.size).toBe(21);
  });

  it('never claims unverified employers are current vacancies or discloses fake salaries', () => {
    for (const course of COURSE_ENRICHMENTS) {
      expect(course.careerEvidence.length).toBeGreaterThan(0);
      for (const ev of course.careerEvidence) {
        if (ev.officialCareersUrl === null) {
          expect(ev.verificationStatus).not.toBe('current_verified');
          expect(ev.salaryDisplay).toBe('Not publicly disclosed');
        }
      }
    }
    expect(getCourseEnrichment('data-analytics')?.aptitudeProfile).toBe('analytics');
    expect(getCourseEnrichment('ui-ux-design')?.catalogSlug).toBe('ui/ux-design');
    expect(getCourseEnrichment('ai-ethics-governance')?.catalogSlug).toBe(
      'ai-ethics-and-governance',
    );
  });
});

describe('Server-authoritative aptitude quiz engine', () => {
  it('withholds answer keys before submit and reveals explanations after submit', () => {
    const attempt = createQuizAttempt('data-analytics', 'easy');
    expect(attempt).not.toBeNull();
    const safe = toSafeAttemptPayload(attempt!);

    // Safe payload must never include correctAnswer or explanation
    for (const q of safe.questions) {
      expect('correctAnswer' in q).toBe(false);
      expect('explanation' in q).toBe(false);
    }

    // Result withheld before submission
    expect(toAttemptResultPayload(attempt!)).toBeNull();

    // Answer the first question correctly and submit
    const first = attempt!.questions[0]!;
    saveAttemptAnswer(attempt!.id, first.question.id, first.question.correctAnswer);
    const submitted = submitQuizAttempt(attempt!.id, 2);
    const result = toAttemptResultPayload(submitted!);

    expect(result).not.toBeNull();
    expect(result!.score).toBe(1);
    expect(result!.focusLossCount).toBe(2);
    expect(result!.breakdown[0]?.explanation.length).toBeGreaterThan(5);
  });
});

describe('Two-player battle engine', () => {
  it('creates expiring room, joins second player, scores deterministically, and picks winner', () => {
    const room = createBattleRoom('manual-testing', 'p1', 'Asha');
    expect(room).not.toBeNull();
    expect(room!.status).toBe('waiting');

    const joined = joinBattleRoom(room!.code, 'p2', 'Karthik');
    expect(joined.ok).toBe(true);
    if (!joined.ok) return;
    expect(joined.room.status).toBe('active');

    // Player 1 answers all correctly and fast
    for (const q of joined.room.players[0]!.questionOrder) {
      submitBattleAnswer(room!.code, 'p1', q.question.id, q.question.correctAnswer, 1000);
    }
    // Player 2 answers all wrongly
    for (const q of joined.room.players[1]!.questionOrder) {
      const wrong = q.question.options.find((o) => o !== q.question.correctAnswer)!;
      submitBattleAnswer(room!.code, 'p2', q.question.id, wrong, 2000);
    }

    const state = getSafeBattleState(joined.room, 'p1');
    expect(state.status).toBe('finished');
    expect(state.winnerId).toBe('p1');
  });
});
