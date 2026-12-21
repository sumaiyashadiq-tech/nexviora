# NEXVIORA — FULL PRODUCT REPAIR & COMPLETION SPECIFICATION
## Mandatory implementation brief for Anti Gravity

**Priority:** Critical  
**Mode:** Repair the EXISTING application. Do not create a new mock-up or replacement project.

---

# A. OWN THE WHOLE IMPLEMENTATION

Act as the senior full-stack engineer, product designer, database engineer, authentication engineer, learning-platform architect, AI engineer, and QA engineer responsible for completing Nexviora.

The current result is not acceptable: it behaves mostly like a frontend mock-up with headings and short placeholder text. Login/session flows, backend Skills, course learning content, YouTube learning videos, manuals/modules, and several required home-page sections are missing or non-functional.

Your job is to inspect the actual project, identify the cause of each failure, and implement the complete working product across frontend, backend, database, and integrations.

Do not merely change wording, add decorative cards, or produce another visual prototype. Do not stop after a plan. Make the code and database changes, run the application, and test the real flows.

## Mandatory safety rules
- First inspect the complete existing repository and current running application.
- Create a backup or version-control checkpoint before significant changes.
- Preserve the existing Nexviora identity, all existing working functionality, all 12 domains, every supplied course, all Skills, and user data.
- Do not replace the project with a fresh template.
- Do not delete or simplify existing content to make the implementation easier.
- Do not invent original course titles if the source catalogue is missing.
- Do not invent API keys, OAuth credentials, video IDs, video URLs, course resources, or successful test results.
- Keep secrets on the server. Never expose service-role keys or provider secrets in browser code.
- Where an external provider or owner approval is required, finish all work possible and clearly identify the exact remaining setup.
- Use real backend/database operations. Do not use hardcoded arrays as a substitute for persistent backend data when the application is expected to manage that data.

# B. REQUIRED HOME / INTRO PAGE — EXACT SECTIONS MUST APPEAR

The first page must be a complete, working Nexviora landing page. The following sections/actions must be visibly present and usable, not merely mentioned in source code or hidden behind unrelated navigation.

1. **Sign up**
2. **Log in**
3. **Continue with Google** / **Sign up with Google**
4. **Explore 12 Domains**
5. **Start Aptitude Quiz**
6. **Two Player Battle**

The page should also include a clear Nexviora introduction, responsive navigation, and a consistent visual identity.

### Expected behavior
- Sign up opens a working registration flow.
- Log in opens a working login flow.
- Google action starts a real Google OAuth flow.
- Explore 12 Domains opens the actual domain catalogue.
- Start Aptitude Quiz opens a real aptitude quiz experience.
- Two Player Battle opens a working two-player quiz/battle experience, not a decorative button.
- Every visible CTA must have a real route and action.
- No dead buttons, `href="#"` placeholders, fake success messages, or links to missing pages.
- The landing page must work on desktop and mobile browsers, especially Chrome.

Do not remove these six required home-page items during redesign or implementation.

# C. REAL AUTHENTICATION AND SESSION MANAGEMENT

Fix the complete authentication system.

Required:
- Email/password signup.
- Email/password login.
- Google OAuth signup/login.
- Email verification where configured.
- Forgot password and secure reset flow.
- Logout.
- Persistent authenticated session across refreshes.
- Protected routes and server-side authorization.
- Correct post-login and post-signup redirects.
- Duplicate-account and invalid-password handling.
- Clear loading, success, and error states.

Use the project's existing authentication provider if it is valid. If Supabase is already used, inspect its Auth settings, callback URLs, database policies, and session integration before changing anything.

Google sign-in must be real OAuth. Configure the frontend and backend callback handling and document the exact authorized origins and redirect URLs. If Google Cloud credentials or consent configuration are missing, report that blocker honestly. Do not leave a decorative Google button.

Test signup → verification if required → login → refresh → protected page → logout. Test Google OAuth when credentials are configured. Never claim it passed if not tested.

# D. EXPLORE ALL 12 DOMAINS

The Explore 12 Domains section must show all 12 actual domains from the original Nexviora specification/project data.

For each domain:
- Show its real title and meaningful description.
- Show its complete list of supplied courses.
- Show course count based on actual database records.
- Open a domain detail page.
- Support browsing/searching/filtering where appropriate.
- Open each course's detail/learning page.

Audit the original domain and course catalogue across existing source files, database seed data, JSON/TypeScript files, project notes, and available assets. Restore every original course. The current reduced course list is not acceptable.

Create a reconciliation report:
- Domain name.
- Original/source course count.
- Existing database count.
- Missing courses found.
- Courses added.
- Final verified count.
- Any source data that could not be recovered.

Do not silently invent or omit courses. If the original course list is unavailable, report the exact missing source instead of pretending the catalogue is complete.

# E. START APTITUDE QUIZ — REAL WORKING FEATURE

Build a functional aptitude quiz module.

Required:
- Aptitude quiz landing/instructions page.
- Multiple questions with answer options.
- Categories such as quantitative aptitude, logical reasoning, verbal ability, and other categories already intended by the product.
- Timer where appropriate.
- Next/previous navigation.
- Answer selection and submission.
- Score calculation on the backend or trusted server logic.
- Result page with score, correct/incorrect review, explanations, and improvement guidance.
- Save quiz attempt and result to the signed-in user's account.
- Retry/practice option.
- Responsive mobile experience.

Questions must be meaningful and validated. Do not show the same hardcoded sample question repeatedly. Store question sets in the database or the project's proper content layer.

# F. TWO PLAYER BATTLE — REAL TWO-PLAYER EXPERIENCE

Implement the Two Player Battle feature as an actual playable experience.

Required:
- Battle landing page with clear instructions.
- Create a battle room/session.
- Join a room using a safe room code or supported invite mechanism.
- Two distinct player identities/sessions.
- Synchronized question progression and answer submission.
- Fair scoring and clear winner/result state.
- Handle player disconnect, timeout, room expiry, and invalid room code.
- Prevent a player from impersonating the other player or submitting duplicate answers.
- Store battle result/history where appropriate.
- Provide a clear rematch/new battle action.

Use a real backend/realtime mechanism compatible with the existing stack. Do not simulate a second player with a fake local bot and call it Two Player Battle. If realtime infrastructure is unavailable, implement a reliable server-polled or other supported approach and document the trade-off.

# G. EVERY COURSE MUST BE A COMPLETE LEARNING MODULE

The current course pages contain only short wording. Replace placeholder descriptions with a proper structured learning experience.

For every course, include as much of the following as is relevant and supported by the course:
1. Course title and domain.
2. Full course overview.
3. Why the subject matters.
4. Learning outcomes.
5. Prerequisites and required knowledge.
6. Who should take the course.
7. Difficulty/level and estimated duration.
8. Complete syllabus broken into modules.
9. Detailed lessons under each module.
10. Step-by-step explanations with examples.
11. Practical examples and real-world use cases.
12. Exercises or activities.
13. Quizzes/checkpoints with answers and explanations.
14. Assignments or mini-projects where suitable.
15. Key terms/glossary.
16. Summary and revision notes.
17. Further reading/resources.
18. Completion criteria and progress tracking.

### Depth requirement
Do not use a four-line generic paragraph as the course content. Each course must teach the subject properly and progressively. Where the topic requires it, provide extensive explanations (even 50 or more lines across the lesson) with examples, definitions, steps, and practical context.

Do not pad content with repeated sentences just to reach a line count. Content must be accurate, structured, useful, and appropriate to the course level.

### Learning UI
- Course overview page.
- Module list.
- Lesson reader.
- Previous/Next lesson.
- Mark lesson complete.
- Save progress to the signed-in user's account.
- Quiz/assignment area where relevant.
- Resume learning from last completed lesson.
- Search/filter across courses.
- Proper empty/loading/error states.

# H. YOUTUBE LEARNING VIDEOS FOR EVERY COURSE

At present, no course has working YouTube videos. Fix this.

For every course:
- Provide a dedicated Videos / Watch & Learn section.
- Find relevant, legitimate educational YouTube videos matching that exact course and lesson.
- Prefer reputable educators, universities, established learning channels, and official sources.
- Use the YouTube Data API or a reliable verified source where available.
- Store verified video metadata: title, channel, video ID/URL, thumbnail, duration if available, and the related module/lesson.
- Use a supported YouTube embed/player and handle unavailable, private, deleted, or region-blocked videos.
- Provide an external YouTube link as a fallback if embedding is blocked.
- Do not generate fake video IDs or random unrelated videos.
- Do not use one generic video for every course.
- Do not claim every course has video coverage until every course has been checked.
- Provide a course-level video coverage report: courses with verified videos, courses with no suitable verified video, and API/configuration blockers.

Where automated search requires a YouTube API key, keep it server-side and document the required environment variable. If no API key is available, use verified curated links from reliable sources where possible; otherwise show a clear “video resource not yet verified” state rather than a broken player.

# I. PROPER MANUALS, NOTES, AND DOWNLOADABLE LEARNING MATERIAL

Every course must have a proper Manual / Study Materials section. A title or a four-line description is not a manual.

For each course, create structured learning material that includes:
- Detailed chapter/module notes.
- Definitions and explanations.
- Step-by-step procedures where relevant.
- Worked examples.
- Diagrams or tables when useful.
- Practical applications.
- Exercises and answer explanations.
- Revision summary.
- Glossary.
- References/further reading.

Support readable in-app lesson/manual pages. Where the project supports file generation/storage, provide downloadable PDF or other suitable study material. Do not show a download button unless a real file exists and the download works.

Use original explanations and properly licensed/open educational resources. Do not copy entire copyrighted textbooks, paid course materials, or protected videos/transcripts.

# J. BACKEND AND SKILLS MUST REALLY WORK

The frontend currently appears to work while backend Skills functionality does not. Diagnose and fix the actual backend.

Inspect:
- Database schema and migrations.
- Skills tables/collections and relationships to domains/courses/users.
- API routes/server actions.
- Authentication and authorization.
- Database access policies/RLS where applicable.
- CRUD operations.
- Frontend-to-backend data fetching.
- Error handling and validation.
- Environment configuration.
- Network/API errors and server logs.

Required Skills behavior:
- Read and display skills from the real database.
- Link skills to the correct domain/course.
- Add/update/remove skills only through authorized backend operations where the product allows it.
- Persist changes across reloads and sessions.
- Show meaningful loading, empty, and error states.
- Do not silently fall back to static sample arrays if the backend request fails.
- Protect user-specific records and admin-only operations.
- Preserve existing skills and repair broken relationships without deleting data.

Also ensure course data, lesson content, quiz attempts, progress, and battle results are persisted through appropriate backend models/services.

# K. MULTILINGUAL AI VOICE — MATCH THE USER'S SELECTED LANGUAGE

The AI voice must match the language selected by the user or the language of the response.

Required behavior:
- If the user selects Tamil, the spoken response must be Tamil.
- If the user selects English, the spoken response must be English.
- If the user selects Tanglish, the spoken response must preserve the Tanglish wording and use a suitable supported speech approach. If the selected TTS engine cannot pronounce Tanglish naturally, explain the limitation and provide the best available fallback without silently converting the text into a different language.
- Do not always speak English when the content is Tamil.
- Do not always speak Tamil when the content is English.
- Keep the spoken words aligned with the visible AI response.
- Provide language selection or reliably detect the response language.
- Provide Play, Pause/Stop, and Mute controls.
- Let users replay a response.
- Do not autoplay unexpected sound.
- Detect available browser voices at runtime and select an appropriate voice for the chosen language.
- Use a suitable female-sounding voice where available, but do not falsely label an unavailable voice as female.
- Provide text-only fallback if the device/browser does not support the required voice.
- Test Tamil and English voice output on supported devices. Document Tanglish limitations if any.

# L. AI COURSE TEACHER / EXPLAINER

The AI should be able to explain a selected course in depth using the actual course syllabus and lesson content.

Required:
- Explain concepts step by step.
- Give examples and practical applications.
- Answer follow-up questions in the context of the current course/module.
- Adapt explanations to beginner/intermediate/advanced level.
- Support Tamil, English, and Tanglish text responses according to user preference.
- Speak in the matching selected language using the voice requirements above.
- Avoid inventing course syllabus details or claiming a lesson exists when it does not.
- Provide a “Explain this lesson” or equivalent action on lesson pages.
- Keep provider API keys on the server and apply reasonable rate limits.

# M. USER DASHBOARD AND LEARNING PROGRESS

After successful authentication, provide a working dashboard with:
- Continue learning.
- Enrolled/in-progress courses where supported.
- Course completion progress.
- Recent lessons.
- Aptitude quiz attempts/results.
- Two Player Battle history/results.
- Skills and learning recommendations based on actual catalog data.
- AI guide/help access.
- Profile/settings and logout.

Persist user progress in the database. Do not calculate all progress only in temporary browser state.

# N. ROBUSTNESS, SECURITY, AND ACCESSIBILITY

- Server-side validation for sensitive operations.
- Correct authorization on protected APIs.
- Secure session management.
- Rate limiting for login, password reset, OTP, quiz/battle submissions, and AI endpoints.
- No passwords, access tokens, OTPs, or provider secrets in logs.
- No service-role or private API keys in client bundles.
- Safe OAuth redirect allowlists.
- Accessible labels, keyboard navigation, readable contrast, and mobile layouts.
- Handle network failures and provider downtime gracefully.
- Provide meaningful errors, not silent failures.

# O. IMPLEMENTATION ORDER — FOLLOW THIS SEQUENCE

1. Inspect current project and capture backup/checkpoint.
2. Run the existing app and record current failures.
3. Audit routes, frontend controls, backend, database, auth, Skills, and course catalogue.
4. Restore and verify all 12 domains and every supplied course.
5. Repair database/API/auth/session foundation.
6. Fix landing page and all six required home-page actions.
7. Complete signup/login/Google OAuth/forgot password.
8. Complete backend Skills and course data.
9. Build complete course modules, lessons, manuals, and verified YouTube resources.
10. Build aptitude quiz and real two-player battle.
11. Add multilingual AI chat/course teacher and language-matched voice.
12. Add dashboard and progress persistence.
13. Run full regression and end-to-end tests.
14. Provide the final report and any remaining external setup requirements.

Do not skip foundational backend work to spend time polishing animations.

# P. ACCEPTANCE TESTS — ALL MUST BE REPORTED

Provide PASS / FAIL / BLOCKED for each item, with evidence or a concise test description.

## Landing page
- Sign up is visible and opens the correct flow.
- Log in is visible and opens the correct flow.
- Continue with Google is visible and starts real OAuth.
- Explore 12 Domains is visible and opens all 12 domains.
- Start Aptitude Quiz is visible and starts a real quiz.
- Two Player Battle is visible and opens the real battle flow.

## Authentication
- New email signup.
- Existing user login.
- Google OAuth callback.
- Session persists after refresh.
- Protected routes reject logged-out users.
- Logout invalidates session.
- Forgot-password email and reset link work.

## Catalog and courses
- Exactly the original 12 domains are accounted for.
- Every source course is present under the correct domain.
- Every course detail page opens.
- Every course has a proper structured learning module.
- Manuals/notes actually contain content.
- Videos are verified and relevant, or explicitly reported unavailable.
- Course progress persists after refresh/relogin.

## Skills/backend
- Skills are fetched from the backend.
- Skills are linked to the correct course/domain.
- Authorized changes persist.
- Errors are visible and handled.
- Existing skill records are preserved.

## Quiz and battle
- Aptitude quiz questions load from the proper content source.
- Answers and scores are calculated correctly.
- Results persist.
- Two different players can join the same battle.
- Answers and score updates synchronize correctly.
- Duplicate/unauthorized submissions are rejected.
- Final result and rematch work.

## AI and voice
- AI chat returns real provider responses.
- AI explains the selected course using real course content.
- Tamil response is spoken in Tamil when a suitable voice exists.
- English response is spoken in English.
- Tanglish is handled honestly with the best supported voice behavior.
- Voice controls and text fallback work.

## Regression
- Existing features, domains, courses, and skills remain intact.
- Mobile and desktop layouts work.
- No dead buttons or missing routes.
- No critical console/server errors.
- Production build succeeds.

# Q. FINAL REPORT — REQUIRED

At completion, provide:
1. What was broken and the root cause.
2. Files/components changed.
3. Database tables/migrations/API routes changed.
4. All six landing-page actions and their actual routes.
5. Authentication test results.
6. A 12-domain course count reconciliation.
7. Course-by-course lesson/manual coverage summary.
8. Course-by-course verified YouTube coverage summary.
9. Skills/backend test results.
10. Aptitude quiz and two-player battle test results.
11. Tamil/English/Tanglish voice test results and limitations.
12. Build and regression test results.
13. Exact environment variable NAMES required (never reveal secret values).
14. Exact external OAuth/API/provider configuration still required.
15. Remaining blockers and the exact action needed to remove each blocker.

# FINAL DEFINITION OF DONE

Nexviora is complete only when the landing page visibly contains Google Sign Up/Login, Explore 12 Domains, Start Aptitude Quiz, and Two Player Battle; authentication and sessions work; all original courses and Skills are preserved and connected to the backend; each course has substantial structured teaching content and a proper manual; relevant verified YouTube learning videos are available where found; quizzes and two-player battle work; and AI voice follows the selected Tamil/English/Tanglish language as supported.

A beautiful frontend with non-working backend is NOT complete. A page with headings and four-line descriptions is NOT a course platform. A button that does nothing is NOT a feature. Never mark untested or credential-blocked integrations as PASS.
