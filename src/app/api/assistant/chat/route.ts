import { NextResponse } from 'next/server';
import { z } from 'zod';
import { AG_CATALOG_COURSES, AG_CATALOG_DOMAINS } from '@/data/ag-course-catalog';

const historyItemSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().max(1000),
});

const chatSchema = z.object({
  message: z.string().trim().min(1, 'Please enter a message.').max(600, 'Message is too long.'),
  pathname: z.string().max(160).optional(),
  language: z.enum(['en', 'tanglish', 'ta']).default('en'),
  history: z.array(historyItemSchema).max(8).optional(),
});

const rateBucket = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = rateBucket.get(key);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 15) return false;
  entry.count += 1;
  return true;
}

function searchCatalog(query: string) {
  const q = query.toLowerCase();
  const tokens = q.split(/\s+/).filter((t) => t.length >= 3);
  return AG_CATALOG_COURSES.filter((c) => {
    const haystack = `${c.title} ${c.domainName}`.toLowerCase();
    return tokens.some((tok) => haystack.includes(tok));
  }).slice(0, 5);
}

function buildCatalogContextSummary(): string {
  return AG_CATALOG_DOMAINS.map(
    (d) => `${d.name} (${d.courses.length}): ${d.courses.map((c) => c.title).join(', ')}`,
  ).join('\n');
}

function buildGroundedHelp(
  message: string,
  language: 'en' | 'tanglish' | 'ta',
  pathname?: string,
): { reply: string; matches: { title: string; domain: string; href: string }[] } {
  const matches = searchCatalog(message).map((c) => ({
    title: c.title,
    domain: c.domainName,
    href: `/courses/library/${c.slug}`,
  }));

  const lower = message.toLowerCase();
  if (matches.length > 0) {
    const listText = matches.map((m) => `• ${m.title} (${m.domain})`).join('\n');
    const prefix =
      language === 'tanglish'
        ? 'Nexviora 12-domain catalogue-la unga question-ku match aagura courses:'
        : language === 'ta'
          ? 'Nexviora 12-துறை பட்டியலில் பொருந்தும் பாடநெறிகள்:'
          : 'Matching courses from Nexviora’s 12-domain / 115-course catalogue:';
    return { reply: `${prefix}\n${listText}\n\nOpen /domains to filter and explore details.`, matches };
  }

  if (lower.includes('quiz') || lower.includes('aptitude') || lower.includes('test')) {
    return {
      reply:
        language === 'tanglish'
          ? 'Randomized, timed, domain-specific aptitude quiz practice panna /quizzes page open pannunga.'
          : 'Practice randomized, timed, domain-specific aptitude quizzes at /quizzes.',
      matches,
    };
  }
  if (lower.includes('battle') || lower.includes('multiplayer') || lower.includes('friend')) {
    return {
      reply:
        language === 'tanglish'
          ? 'Friends kooda 2-player Course Battle aada /battle open panni invite code share pannunga.'
          : 'Create or join a two-player Course Battle with an expiring invite code at /battle.',
      matches,
    };
  }
  if (lower.includes('login') || lower.includes('sign') || lower.includes('password') || lower.includes('google')) {
    return {
      reply:
        'Use /login for Google or Email/Password sign-in, /signup to register, and /forgot-password to reset your password.',
      matches,
    };
  }

  return {
    reply: `I am your Nexviora guide (viewing ${pathname || '/'}). I have full access to all ${AG_CATALOG_DOMAINS.length} domains and ${AG_CATALOG_COURSES.length} courses. Ask about any domain, course, /quizzes, /battle, or login/password help.`,
    matches,
  };
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a minute before asking again.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request.' }, { status: 400 });
  }

  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid message.' },
      { status: 400 },
    );
  }

  const groqKey = process.env.GROQ_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  const provider = groqKey ? 'groq' : openaiKey ? 'openai' : null;
  const apiKey = groqKey || openaiKey || '';
  const apiUrl =
    provider === 'groq'
      ? 'https://api.groq.com/openai/v1/chat/completions'
      : 'https://api.openai.com/v1/chat/completions';
  const model =
    provider === 'groq'
      ? process.env.GROQ_MODEL?.trim() || 'openai/gpt-oss-120b'
      : process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';

  const grounded = buildGroundedHelp(
    parsed.data.message,
    parsed.data.language,
    parsed.data.pathname,
  );

  if (!provider || !apiKey) {
    return NextResponse.json({
      reply: `${grounded.reply}\n\nNote: Live generative AI responses require GROQ_API_KEY or OPENAI_API_KEY in server environment variables; this reply came directly from the verified Nexviora catalogue.`,
      matches: grounded.matches,
      providerConfigured: false,
      mode: 'catalog_help',
    });
  }

  const langRule =
    parsed.data.language === 'tanglish'
      ? 'Respond in conversational Tanglish (Tamil written in English letters).'
      : parsed.data.language === 'ta'
        ? 'Respond in clear, natural Tamil.'
        : 'Respond in clear, simple English.';

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15_000);

    const res = await fetch(apiUrl, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: 450,
        temperature: 0.4,
        messages: [
          {
            role: 'system',
            content: `You are the friendly robot-girl learning companion for Nexviora. ${langRule}
Ground every course/domain answer strictly in the official Nexviora 12-domain / 115-course catalogue below. Never invent courses, salaries, job vacancies, certificates, or YouTube URLs. Clearly distinguish general guidance from official catalogue content.\n\nCATALOGUE:\n${buildCatalogContextSummary()}`,
          },
          ...(parsed.data.history ?? []).slice(-6),
          {
            role: 'user',
            content: `Current page: ${parsed.data.pathname || '/'}\nLearner question: ${parsed.data.message}`,
          },
        ],
      }),
    });

    clearTimeout(timer);

    if (!res.ok) {
      return NextResponse.json({
        reply: `${grounded.reply}\n\nNote: AI provider returned HTTP ${res.status}, so I replied using verified Nexviora catalogue data.`,
        matches: grounded.matches,
        providerConfigured: true,
        mode: 'fallback',
      });
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = data.choices?.[0]?.message?.content?.trim() || grounded.reply;

    return NextResponse.json({
      reply,
      matches: grounded.matches,
      providerConfigured: true,
      mode: provider,
    });
  } catch {
    return NextResponse.json({
      reply: `${grounded.reply}\n\nNote: The AI provider timed out or was unreachable, so I replied using verified Nexviora catalogue data.`,
      matches: grounded.matches,
      providerConfigured: true,
      mode: 'fallback',
    });
  }
}
