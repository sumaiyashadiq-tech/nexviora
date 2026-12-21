# NEXVIORA — MASTER AUDIT & FINAL REPORT

Date: 2026-12-19

## 1. Complete 12-Domain / 115-Course Audit
All entries recovered verbatim from `COURSE_CATALOG.md` (`src/data/ag-course-catalog.ts`). Duplicates: **0**.

| # | Domain | Source Courses | In App (`/domains`) | Notes |
|---|---|---|---|---|
| 1 | Data Analytics & Business Intelligence | 9 | 9 | Data Analytics, Business Analytics, Power BI, Tableau also linked to live DB courses |
| 2 | UI/UX & Design | 12 | 12 | UI/UX Design & Graphic Design linked to live DB courses |
| 3 | Software Testing & Quality Assurance | 10 | 10 | Manual Testing linked to live DB course |
| 4 | Business & Project Management | 9 | 9 | Project Management, Product Management, Agile & Scrum linked to live DB courses |
| 5 | Digital Marketing | 12 | 12 | Digital Marketing linked to live DB course |
| 6 | AI & No-Code Automation | 12 | 12 | Generative AI, Prompt Engineering, No-Code Automation linked to live DB courses |
| 7 | Cybersecurity & IT Infrastructure | 12 | 12 | Cybersecurity GRC & Cloud Fundamentals linked to live DB courses |
| 8 | Technical Writing & Communication | 8 | 8 | Technical Writing linked to live DB course |
| 9 | CRM & Enterprise Tools | 7 | 7 | Dedicated shareable detail pages (`/courses/library/[slug]`) |
| 10 | IT Operations & Support | 7 | 7 | IT Service Management linked to live DB course |
| 11 | Multimedia & Creative Technology | 9 | 9 | Dedicated shareable detail pages (`/courses/library/[slug]`) |
| 12 | No-Code & Low-Code Development | 8 | 8 | Dedicated shareable detail pages (`/courses/library/[slug]`) |
| **Total** | **12 Domains** | **115** | **115** | **Zero duplicates; zero omitted items** |

*(Existing 21 live Supabase DB courses & 63 seeded sessions remain completely untouched.)*

## 2. Requirements Coverage Summary
- **Brand Identity (`Nexviora` + Penguin Mascot):** Done (`src/components/brand-lockup.tsx`, `public/images/nexviora-penguin.webp`, misspelled wordmark excluded).
- **Theme System (Light Neutral / Dark Blue-Grey / System):** Done (`src/app/globals.css`, `src/components/theme-toggle.tsx`, `nexviora-theme` persistence).
- **Intro / Landing Page (`/`):** Done with prominent **Sign Up Free**, **Login**, **Continue with Google**, **12 Domains (115 courses)**, **Aptitude Quiz**, and **2-Player Battle**.
- **Authentication:** Supabase Auth (Email/Password sign-up & sign-in, Resend verification email with 60s cooldown, Forgot/Reset Password, Google OAuth, Microsoft `azure` OAuth, Phone SMS OTP with country code & cooldown, Show/Hide password, Protected routes via `src/proxy.ts`).
- **AI Chat (`POST /api/assistant/chat` & `robot-guide.tsx`):** Grounded in all 12 domains / 115 courses, multi-turn `history`, per-chat `English / Tanglish / தமிழ்` switcher, Clear chat history, Stop generation/speech, matching course link pills, and honest server-key notice when `OPENAI_API_KEY` is absent.
- **Onboarding Tour (`onboarding-tour.tsx`):** Language selector (`English / Tanglish / தமிழ்`), `Back / Next / Skip / Finish`, Escape close, real `data-tour` attributes on navigation items, opt-in voice playback.
- **Female-Sounding Voice / TTS:** `selectPreferredFemaleVoice()` helper selects a preferred female-sounding voice where exposed by the browser, with Play/Pause/Resume/Stop/Mute/Replay controls and text transcripts.
- **Course Voice Explainer & YouTube Embeds:** `<CourseVoiceExplainer />` on `/courses/[slug]` and responsive 16:9 `<YouTubeEmbed />` with `Open on YouTube` fallback link.

## 3. Environment Variables (Names Only — Never Commit Secrets)
- `NEXT_PUBLIC_SUPABASE_URL` *(configured)*
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` *(configured)*
- `SUPABASE_SERVICE_ROLE_KEY` *(awaiting owner setup for `/admin` role elevation)*
- `OPENAI_API_KEY`, `OPENAI_MODEL`, `OPENAI_TTS_VOICE` *(awaiting owner setup for live AI / server TTS)*
- `GEMINI_API_KEY` *(optional)*

## 4. External Setup Steps Still Needed (Supabase Dashboard)
1. **Email Verification & Password Reset:** Configure Custom SMTP in **Authentication → Emails / SMTP** and add `http://localhost:3000/auth/callback` & `http://localhost:3000/auth/confirm` to **Redirect URLs**.
2. **Google OAuth:** Enable **Google** provider and add Google Cloud Client ID/Secret.
3. **Microsoft OAuth:** Enable **Azure** provider and add Microsoft Entra ID Client ID/Secret.
4. **Phone SMS OTP:** Enable **Phone** provider and connect an SMS provider (Twilio/MessageBird/Vonage).
5. **Leaked Password Protection:** Enable in **Authentication → Settings → Password Security**.

## 5. Run & Deploy
- **Local dev:** `npm.cmd run dev` (http://localhost:3000)
- **Checks:** `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run test:e2e`, `npm.cmd run build`
- **Deploy:** Push to Git and deploy to Vercel with the environment variables listed in Section 3.
