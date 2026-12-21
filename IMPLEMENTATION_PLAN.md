# IMPLEMENTATION_PLAN — Nexviora Enhancement Integration

Date: 2026-12-19

## 1. Repository Discovery & Baseline
- **Framework:** Next.js 16.5.3 (App Router, Turbopack), React 19.3.1, TypeScript 6.0.3 (strict)
- **Database & Auth:** Supabase PostgreSQL 17 + `@supabase/ssr` + `src/proxy.ts` (`getClaims()`)
- **Existing Content Preserved:**
  - All 21 live Supabase DB courses and 63 seeded sessions
  - All 12 exact domains and 115 exact catalogue courses (`src/data/ag-course-catalog.ts`)
  - All 21 enriched course roadmaps, career evidence, resume/portfolio templates, Tanglish print guides (`src/data/course-enrichment.ts`)
  - Domain-specific aptitude quiz engine (`/quizzes`) and 2-player battle mode (`/battle`)
  - Existing auth routes (`/login`, `/signup`, `/forgot-password`, `/reset-password`, `/auth/callback`, `/auth/confirm`), Admin CMS (`/admin`), Instructor Studio (`/instructor`), and private media delivery APIs

## 2. Minimal-Change Plan
1. **Brand Identity (`Nexviora`):**
   - Crop only the penguin mascot from `penguin_logo_reference.jpg` (excluding the misspelled text in the reference image) and render exact text **`Nexviora`** beside it in a reusable `<BrandLockup />` component.
   - Preserve existing routes, URLs, and database records.
2. **Theme System (Light Neutral / Dark Blue-Grey / System):**
   - Dark theme: `#1C2839` (background), `#2D3D52` (cards), `#415169` (secondary surfaces), `#5E6D88` (borders/accents), near-white readable text.
   - Light theme: clean white/off-white neutrals (`#FAF9F6`, `#FFFFFF`, `#F1F0EC`, `#D9D6CE`, `#1C2839`).
   - Persistent Light / Dark / System selector in `ThemeToggle`.
3. **Onboarding & Language Preference (`Tamil` / `Tanglish` / `English`):**
   - Replayable guided tour (`<OnboardingTour />`) with language picker, accessible keyboard controls, captions/transcript, mute/replay, opt-in voice playback, and reduced-motion support.
4. **AI Robot-Girl Companion & Course Voice Explainer:**
   - Per-chat language switch (`Tamil` / `Tanglish` / `English`), stop-generation button, and honest grounded responses in `/api/assistant/chat`.
   - Opt-in `<CourseVoiceExplainer />` on `/courses/[slug]` with Play/Pause/Resume/Stop/Replay, captions/transcript, and browser TTS fallback (without claiming guaranteed voice gender when provider cannot guarantee it).
5. **YouTube Embed Repair:**
   - Reusable responsive 16:9 `<YouTubeEmbed />` supporting `youtube.com/watch`, `youtu.be`, `/embed/`, and `/shorts/` with safe ID validation and an "Open on YouTube" fallback link.

## 3. Risks & Credentials Required
- **OAuth / Email / SMS Providers:** Configured in Supabase Dashboard (Google, Microsoft `azure`, Phone SMS provider, custom SMTP). Never faked in client code.
- **OpenAI / TTS:** Requires server-only `OPENAI_API_KEY` for live AI chat; falls back honestly to built-in navigation help and browser TTS when unset.
- **Rollback:** All edits are additive in Git working tree; no destructive database migrations are executed.
