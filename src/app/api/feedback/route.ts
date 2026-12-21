import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentActor } from '@/server/services/auth';

const feedbackSchema = z.object({
  category: z.enum(['course', 'quiz', 'assistant', 'accessibility', 'general']),
  message: z.string().trim().min(5, 'Please share at least 5 characters.').max(1000),
  courseSlug: z.string().max(120).optional(),
});

type FeedbackItem = {
  id: string;
  userId: string | null;
  category: string;
  courseSlug: string | null;
  message: string;
  createdAt: string;
};

const globalStore = globalThis as unknown as {
  __ssFeedback?: FeedbackItem[];
};
const feedbackStore = (globalStore.__ssFeedback ??= []);

export async function POST(request: Request) {
  const actor = await getCurrentActor();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid feedback.' },
      { status: 400 },
    );
  }

  feedbackStore.push({
    id: `fb-${Date.now()}`,
    userId: actor?.userId ?? null,
    category: parsed.data.category,
    courseSlug: parsed.data.courseSlug ?? null,
    message: parsed.data.message,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
