# Supabase Project Setup — SkillSphere Academy

## Connected Project
- **Project Name:** SkillSphere Academy
- **Project Ref:** `xnnmkccojslqdjsspbdw`
- **Region:** `ap-northeast-2`
- **Database:** PostgreSQL 17

## Environment Variables
Create `.env.local` from `.env.example`:

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project API URL (`https://xnnmkccojslqdjsspbdw.supabase.co`).
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable key (`sb_publishable_...`) used by `@supabase/ssr` browser and server clients.
- `SUPABASE_SERVICE_ROLE_KEY` — **Server-only** secret key for privileged server actions/tests/seeding. Never prefix with `NEXT_PUBLIC_` and never import in client components.

## Auth & Security Configuration
1. **Sign-in & Sign-up:** Email/Password auth enabled. Public signups create `student` profiles only via database trigger (`public.handle_new_user`).
2. **Redirect URLs (Supabase Dashboard -> Authentication -> URL Configuration):**
   - Add `http://localhost:3000/auth/callback` and `http://localhost:3000/auth/confirm` (plus your production domain equivalents) for PKCE callbacks, email confirmation, and password reset links.
   - If customizing Supabase Auth Email Templates to use `token_hash` (recommended for cross-browser SSR confirmation):
     - Confirm Signup: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/dashboard`
     - Reset Password: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/reset-password`
3. **Leaked Password Protection:** Enable HaveIBeenPwned password checks in **Authentication -> Settings -> Password Security** (flagged by Supabase Security Advisor).
4. **Row Level Security (RLS):** Enabled on all tables in `public`. Never disable RLS on exposed tables.

## Storage Buckets
Private buckets (accessed via server-authorized signed URLs only):
- `voice-lectures`
- `voice-recordings`
- `study-materials`
- `practice-files`
- `chat-files`
- `community-images`

Public buckets:
- `profile-images` (avatars)
- `learning-materials` (explicitly public assets only)

## Migrations & Type Generation
- Database schema migrations are tracked in `supabase/migrations/`.
- After schema changes, regenerate `src/types/database.ts` and run `get_advisors` (`security` and `performance`) to verify no regressions.
