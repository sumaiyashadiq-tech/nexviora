import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export type LiveAuthProviders = {
  email: boolean;
  google: boolean;
  azure: boolean;
  phone: boolean;
  checkedLive: boolean;
};

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json<LiveAuthProviders>({
      email: false,
      google: false,
      azure: false,
      phone: false,
      checkedLive: false,
    });
  }

  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: { apikey: supabaseKey },
      cache: 'no-store',
    });
    if (!res.ok) {
      return NextResponse.json<LiveAuthProviders>({
        email: true,
        google: false,
        azure: false,
        phone: false,
        checkedLive: false,
      });
    }
    const data = (await res.json()) as {
      external?: {
        email?: boolean;
        google?: boolean;
        azure?: boolean;
        phone?: boolean;
      };
    };
    return NextResponse.json<LiveAuthProviders>({
      email: Boolean(data.external?.email ?? true),
      google: Boolean(data.external?.google),
      azure: Boolean(data.external?.azure),
      phone: Boolean(data.external?.phone),
      checkedLive: true,
    });
  } catch {
    return NextResponse.json<LiveAuthProviders>({
      email: true,
      google: false,
      azure: false,
      phone: false,
      checkedLive: false,
    });
  }
}
