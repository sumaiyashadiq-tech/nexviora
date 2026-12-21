# NEXVIORA — MASTER REQUIREMENTS & IMPLEMENTATION SPECIFICATION
Version: 1.0
Purpose: Give this ZIP to the Anti Gravity agent as the complete implementation brief.

## 1. PRIMARY INSTRUCTION — TAKE OWNERSHIP OF THE COMPLETE TASK

Act as the lead full-stack engineer, UI/UX engineer, database engineer, authentication engineer, AI integration engineer, QA engineer, and deployment engineer for the EXISTING Nexviora project.

Inspect the entire existing project first. Then implement, connect, test, and fix every requirement in this document. Do not stop after creating a visual mock-up, frontend-only screens, placeholder buttons, or a plan. The required outcome is a working application.

Do not ask the user to manually perform coding or configuration that you can safely do inside the project. If a credential, OAuth consent, phone/SMS provider, email provider, domain verification, or other external account authorization is genuinely required, complete all code/configuration possible first, then clearly identify the exact external action and required value. Never fabricate credentials or claim an integration works without testing it.

## 2. NON-NEGOTIABLE PROJECT PRESERVATION

- Work on the existing Nexviora project. Do not rebuild it from scratch.
- Before editing, inspect the repository structure, framework, routes, components, styles, environment variables, database schema, migrations, authentication setup, AI integrations, and existing course/skill data.
- Create a backup or a safe version-control checkpoint before major changes, if the environment supports it.
- Preserve all existing working features, pages, design elements, Courses, Skills, user data, and the existing 12-domain structure.
- Do not delete, overwrite, rename, or replace existing course or skill records merely to simplify implementation.
- Use additive, backward-compatible database migrations wherever possible.
- Do not seed duplicate courses. Use stable IDs or safe upsert logic.
- Do not replace real integrations with mock data.
- If a feature already works, verify it and leave it intact unless a necessary compatible improvement is required.
- After changes, run the application and regression-test existing pages and course/skill navigation.

## 3. COMPLETE COURSE CATALOG — ALL 12 DOMAINS

The user originally supplied 12 domains containing many courses under each domain. The current application displays fewer courses than were supplied. This is a critical missing requirement.

Your task:
1. Inspect every existing source of course information in the project: source files, prompts, seed files, JSON/TypeScript arrays, database records, documentation, previous generated files, and any available project data.
2. Recover the FULL original list of all 12 domains and every course supplied under each domain.
3. Add every missing course to the application and database.
4. Preserve the correct domain-to-course relationship, course titles, descriptions, levels, categories, and other available metadata.
5. Ensure every course appears in the correct domain and is reachable from the UI.
6. Check for duplicates and missing entries.
7. Produce a final audit showing, for each of the 12 domains: total source courses found, courses already present, courses added, and final total.
8. Do not invent course titles or silently omit courses. If the original full course list cannot be recovered from the project files or available data, report exactly what source is missing and request that source. Do not pretend the catalog is complete.

The final course catalog must include all original courses, not merely a small sample or a few representative courses.

## 4. INTRO / LANDING PAGE

Create or complete a polished, responsive Nexviora introduction page consistent with the existing brand and design.

It must include:
- Clear Nexviora identity and concise explanation of the platform.
- Prominent Sign Up and Login actions.
- A visible "Continue with Google" / "Sign in with Google" option.
- A clean email-based sign-up/login route.
- A clear way to access the platform's course domains and learning features after authentication.
- Responsive layout for mobile, tablet, and desktop.
- Loading, validation, success, and error states.
- No dead buttons, fake links, or decorative controls that do nothing.

If the current design already contains a Google/Chrome-related sign-in option, inspect what it actually means and implement the correct supported authentication flow. Google OAuth is the required provider; do not describe ordinary Chrome browser access as a separate authentication provider.

## 5. AUTHENTICATION — SIGN UP AND LOGIN

Implement real authentication, not a frontend-only simulation.

Required:
- Email and password sign-up.
- Email and password login.
- Google OAuth sign-in/sign-up.
- Secure session handling.
- Sign out.
- Protected routes for authenticated pages.
- Correct redirects after successful authentication.
- Useful validation and understandable error messages.
- Prevent unauthenticated users from accessing protected learning pages.
- Preserve the user's session appropriately across refreshes.
- Avoid exposing secret keys in frontend code.

If the project uses Supabase, use its supported Auth APIs and configuration. If it uses another established backend, follow the existing architecture rather than introducing an unnecessary second auth system.

### Expected user journey
1. Visitor opens the Nexviora intro page.
2. Visitor chooses Sign Up or Login, or Continue with Google.
3. Authentication completes successfully.
4. If email verification is enabled, guide the user through verification.
5. Only after successful authentication, route the user into the authenticated Nexviora experience.
6. Start the AI onboarding guide on the appropriate first authenticated screen.

## 6. EMAIL FUNCTIONALITY

Implement real email workflows using the project's configured email/auth provider.

Required:
- Sign-up verification email, if supported by the auth setup.
- Password reset email.
- Clear confirmation and failure states.
- Correct redirect URLs for the deployed application.
- Do not display "email sent" unless the provider confirms the request was accepted.
- Never expose provider API keys or service-role keys in browser code.

If a separate transactional email provider is needed, prepare the integration and list the exact environment variables and account-side setup still required.

## 7. SMS / PHONE VERIFICATION

Implement real SMS OTP verification using a supported provider or the existing authentication provider's phone-auth capability.

Required:
- Phone number input with country code.
- OTP request and verification.
- Resend cooldown and sensible rate limiting.
- Invalid/expired OTP handling.
- Clear success and failure states.
- Secure handling of verification attempts.
- Do not create a fake OTP or claim SMS works if no provider is connected.

If an SMS provider account, credentials, sender registration, or billing setup is required, complete all code that can be completed and provide the exact remaining setup steps.

## 8. FORGOT PASSWORD / RESET PASSWORD

Required complete flow:
1. User selects "Forgot password?" from Login.
2. User enters their registered email.
3. System requests a password-reset email from the real auth provider.
4. User opens the secure reset link.
5. User sets and confirms a new password.
6. System validates the reset token and password rules.
7. User receives a clear success message and can log in with the new password.

Handle invalid, expired, and already-used reset links safely. Do not make a fake reset form that changes nothing.

## 9. AI CHAT — REAL FUNCTIONALITY

Integrate the AI chat with a real AI provider through a secure backend/server-side function.

Required:
- Working chat input and send action.
- Real AI responses.
- Loading/typing state.
- Error and retry handling.
- Conversation context where appropriate.
- Clear chat history behavior.
- Safe handling of API keys through server-side environment variables.
- No hardcoded fake assistant responses.
- No API secrets in client bundles or public repository files.

The AI assistant should understand the Nexviora platform's 12 domains, complete course catalog, skills, navigation, and learning flow. Use the actual catalog as its knowledge source rather than inventing course details.

## 10. AI ONBOARDING GUIDE — ROBOT / MOVING GUIDE

After the user successfully signs up or logs in, the AI guide should help the user understand how to use Nexviora before or while entering the main learning area.

Required experience:
- A friendly animated robot/AI guide character.
- The robot should have smooth, polished movement or animation; avoid distracting or excessive movement.
- The guide should introduce itself and explain the next useful action.
- It should visually point to or highlight relevant interface elements.
- It should guide users step by step, for example: "Go to Domains", "Choose a course", "Open Skills", or "Start learning".
- Use contextual tooltips, highlighted UI elements, guided steps, and clear Next/Back/Skip controls.
- The guide must point to real elements that exist on the page.
- The guide should not block essential buttons or prevent normal navigation.
- Users should be able to replay the tour from Help/Guide.
- Remember completion state appropriately, with an option to replay.
- On mobile, adapt the guide so highlights and tooltips remain readable and usable.

The AI guide must be genuinely useful and context-aware. Do not create a robot animation that merely moves without providing functional guidance.

## 11. FEMALE VOICE / TEXT-TO-SPEECH

Add a natural female-sounding voice for the AI guide and, where appropriate, AI chat responses.

Required:
- Use a real text-to-speech provider or supported browser speech capability.
- Select a female voice where the chosen provider/browser offers one.
- Add Play, Pause/Stop, and mute controls.
- Provide readable text alongside speech.
- Avoid automatically speaking loudly on every page load; use a clear first-time prompt or user-controlled playback where appropriate.
- Handle browsers/devices that do not support the selected voice.
- Provide a fallback to text-only guidance.
- Do not claim a particular voice is guaranteed across every device if voice availability depends on the browser or provider.

## 12. NAVIGATION AND LEARNING EXPERIENCE

- Ensure the authenticated landing/dashboard is reachable after login.
- Ensure all 12 domains are visible and navigable.
- Ensure every recovered course is visible under its correct domain.
- Ensure course detail pages open correctly.
- Ensure existing Skills pages and features remain intact.
- Ensure AI guidance can direct users to real domain/course/skill routes.
- Add loading, empty, and error states where necessary.
- Keep the interface responsive and accessible.

## 13. SECURITY AND CONFIGURATION

- Keep secrets on the server only.
- Use environment variables for provider keys and URLs.
- Never commit service-role keys, private API keys, OTP secrets, or passwords.
- Validate inputs on both client and server.
- Apply authentication checks to protected server operations.
- Use safe database access policies (including RLS where applicable).
- Add reasonable rate limits to OTP, login, password reset, and AI endpoints.
- Avoid logging passwords, OTP values, access tokens, or private user data.
- Document every required environment variable without writing its secret value into source code.

## 14. TESTING — DO NOT SKIP

Test the actual running application, not only the source code.

### Authentication tests
- Email sign-up.
- Email login.
- Google OAuth flow.
- Sign out.
- Protected route access.
- Session persistence.
- Email verification if enabled.

### Email/SMS tests
- Verification email request.
- Forgot-password email request.
- Reset link flow.
- SMS OTP request and verification, if provider credentials are configured.
- Invalid and expired token/OTP handling.

### AI tests
- Send a real chat message and receive a provider response.
- Verify the assistant can answer using the actual Nexviora catalog.
- Verify error handling when the provider is unavailable.
- Verify no API key is exposed to the browser.

### Guide and voice tests
- AI guide appears after authentication at the intended stage.
- Robot animation works on desktop and mobile.
- Guide highlights actual UI elements.
- Next, Back, Skip, and Replay work.
- Female voice plays when supported.
- Stop/mute controls work.
- Text fallback works.

### Catalog and regression tests
- Verify all 12 domains.
- Verify every original course is present.
- Verify no duplicate course entries.
- Verify all course links/details work.
- Verify existing Skills and other working features still work.
- Check browser console, server logs, and build output for errors.

## 15. DEFINITION OF DONE

Do not mark the project complete merely because the pages look correct.

The task is complete only when:
- Existing Nexviora project is preserved.
- All 12 domains and every recoverable original course are present.
- Landing page and Google/email authentication work.
- Email workflows work.
- SMS OTP works when provider setup is complete; otherwise the exact external dependency is documented honestly.
- Forgot-password flow works end to end.
- AI chat returns real provider responses.
- Post-login AI robot guide provides functional step-by-step navigation.
- Female voice works where supported, with text fallback.
- Existing Courses and Skills remain intact.
- Responsive UI and regression tests pass.
- Remaining external credentials/configuration are listed precisely.
- A final report includes completed items, test evidence, unresolved blockers, and exact next steps.

## 16. REQUIRED FINAL REPORT

At the end, provide:
1. Summary of files/components changed.
2. Database migrations or schema changes.
3. Authentication and provider integrations completed.
4. Environment variables required (names only; never reveal secret values).
5. A 12-domain course audit with counts.
6. Test results for each requirement.
7. Any external account/credential steps still needed.
8. Known limitations and unresolved issues.
9. How to run the project locally and deploy it.

## FINAL EXECUTION RULE

Start by auditing the existing project and locating the complete original 12-domain course list. Then implement in safe, logical stages. Preserve working functionality throughout. Do not stop at a plan or visual prototype. Do not invent missing course data, credentials, or test results. Complete everything that can be completed within the available project and clearly report anything that requires the user's external authorization.
