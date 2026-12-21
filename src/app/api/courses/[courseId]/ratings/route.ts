import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentActor } from '@/server/services/auth';

const ratingSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().max(500).optional(),
});

// Stores validated session ratings in server memory until a dedicated course_ratings migration is applied.
type StoredRating = {
  courseId: string;
  userId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
};

const globalStore = globalThis as unknown as {
  __ssCourseRatings?: Map<string, StoredRating>;
};
const ratingsStore = (globalStore.__ssCourseRatings ??= new Map<string, StoredRating>());

export async function GET(
  _request: Request,
  context: { params: Promise<{ courseId: string }> },
) {
  const { courseId } = await context.params;
  const entries = Array.from(ratingsStore.values()).filter(
    (r) => r.courseId === courseId,
  );
  const count = entries.length;
  const average =
    count > 0
      ? Math.round((entries.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10
      : null;

  return NextResponse.json({
    courseId,
    count,
    average,
    persistedToDatabase: false,
  });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ courseId: string }> },
) {
  const actor = await getCurrentActor();
  if (!actor) {
    return NextResponse.json(
      { error: 'Please sign in to submit an optional course rating.' },
      { status: 401 },
    );
  }

  const { courseId } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = ratingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid rating.' },
      { status: 400 },
    );
  }

  const key = `${courseId}:${actor.userId}`;
  ratingsStore.set(key, {
    courseId,
    userId: actor.userId,
    rating: parsed.data.rating,
    comment: parsed.data.comment || null,
    createdAt: new Date().toISOString(),
  });

  const entries = Array.from(ratingsStore.values()).filter(
    (r) => r.courseId === courseId,
  );
  const count = entries.length;
  const average =
    Math.round((entries.reduce((s, r) => s + r.rating, 0) / count) * 10) / 10;

  return NextResponse.json({ ok: true, count, average });
}
