import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createQuizAttempt, toSafeAttemptPayload } from '@/lib/quiz-engine';

const createSchema = z.object({
  courseSlug: z.string().min(1),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please select a valid course and difficulty.' },
      { status: 400 },
    );
  }

  const attempt = createQuizAttempt(parsed.data.courseSlug, parsed.data.difficulty);
  if (!attempt) {
    return NextResponse.json(
      { error: 'Course aptitude pool not found.' },
      { status: 404 },
    );
  }

  return NextResponse.json(toSafeAttemptPayload(attempt), { status: 201 });
}
