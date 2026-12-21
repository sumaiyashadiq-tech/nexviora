# ANTIGRAVITY IMPLEMENTATION PACKAGE
## Existing Project: Course Library + Login/Sign-Up + YouTube Learning Videos

You are modifying an EXISTING educational website/application. This is an enhancement task, NOT a rebuild.

## NON-NEGOTIABLE PRESERVATION RULES

1. Inspect the existing repository, app architecture, routes, database, authentication, logo assets, branding, navigation, pages, components, and current features before editing.
2. Do not rebuild, replace, migrate, or redesign the whole project.
3. Do not delete or overwrite existing course records, student records, enrollments, user accounts, settings, or content.
4. Do not change the existing website logo. Keep the exact existing logo asset, colors, dimensions, shape, and current position. Do not generate a replacement logo.
5. Preserve the existing website design, branding, navigation, responsive behavior, and every previously implemented requirement.
6. Only add or adjust the specific course-library and login/sign-up functionality described in this package.
7. Make the smallest possible changes. Reuse existing components, styles, APIs, and database structures wherever possible.
8. Before modifying files or schema, create a backup/restore point or use version control. Use additive, backward-compatible database migrations only.
9. If a change risks breaking an existing feature, stop and report the risk instead of proceeding.
10. Do not claim a feature works until it has been implemented and tested.

## A. CURRENT COURSE CATALOG — SOURCE OF TRUTH

The owner reports that the existing platform currently shows 12 domains and 109 courses. The exact course names supplied in `COURSE_CATALOG.md` are the requested course catalogue for this change.

- Preserve all existing courses and their records.
- Add or map every course in `COURSE_CATALOG.md` under its correct domain.
- Do not put a course under an unrelated domain.
- Do not rename, merge, duplicate, or silently omit supplied course names.
- Do not invent extra course names and present them as owner-approved.
- Show accurate domain-wise and total course counts based on actual database records. Do not hardcode “109” if the real count differs after safe reconciliation.
- The earlier platform goal is to support 500+ genuine non-coding courses and scale beyond that. Treat this as a scalable expansion target, not permission to create fake/empty records. Additional courses beyond the supplied catalogue must be genuinely relevant to these domains, have meaningful verified content/source references, and be added through the existing admin approval process (or clearly marked as suggestions awaiting approval).
- Never delete existing domains or courses merely to make the list match the supplied catalogue.

## B. REQUIRED DOMAIN → COURSE → DETAILS EXPERIENCE

Implement this hierarchy in the existing course area:

DOMAIN
  → relevant courses in that domain
      → individual course details page

When a user selects a domain, show only the courses belonging to that domain. When a user selects a course, open its own complete details page with a stable, shareable URL.

Each course details page should display the information that actually exists or is authored/verified for that course, including:
- Course title, domain, and subdomain (where applicable)
- Course overview and description
- What the learner will learn / learning outcomes
- Complete syllabus
- Modules and lessons
- Course duration and difficulty level
- Eligibility and prerequisites
- Skills gained
- Practical exercises, assignments, case studies, and projects where relevant
- Assessments/quizzes where available
- Certification information (do not imply accreditation unless verified)
- Career opportunities and related courses
- Learning resources and FAQs where available
- Video lessons in Tamil and English, when suitable videos are available
- Share action

Do not show empty headings, fabricated details, fake certification claims, or placeholder course content as if it were real. If a detail is not yet available, show a clear “Coming soon” or omit that section according to the existing design.

## C. COURSE SHARING

Add a Share option to every course details page:
- Copy course URL
- WhatsApp share
- Email share
- Native device share where supported
- Other social sharing only where supported by the platform

The shared URL must open the exact course details page. Sharing must not expose student-private information or protected course data.

## D. YOUTUBE VIDEO INTEGRATION — TAMIL + ENGLISH

For each course, provide separate Tamil and English video-learning sections/tabs when suitable content is available.

Requirements:
1. Find suitable YouTube videos for the exact course/topic in Tamil and in English.
2. Prefer reliable, relevant educational videos. Check title, channel, language, and topic relevance before adding.
3. Do not assume a video is Tamil or English from its title alone; verify language as far as the available metadata allows.
4. Use the official YouTube embed/player or YouTube Data API approach supported by the existing app. The learner should be able to open/watch the video directly on YouTube.
5. Provide a visible “Watch on YouTube” link that opens the original video on YouTube.
6. If both languages have suitable videos, show both Tamil and English options. If only one language has a suitable verified result, show that language and clearly indicate the other is not yet available. Never fabricate a video URL or ID.
7. Respect YouTube terms, API quotas, copyright, and embedding restrictions. Do not download or rehost YouTube videos.
8. Store video metadata (video ID, title, channel, language, source URL, course association, verification date) in the existing database or a safe additive structure.
9. If automatic discovery is implemented, require relevance/language checks and admin approval before publishing videos. Do not auto-publish unverified search results.
10. Handle unavailable, private, deleted, region-restricted, or non-embeddable videos gracefully.

## E. LOGIN / SIGN-UP UI — USE THE UPLOADED REFERENCE IMAGE

The uploaded image `LOGIN_REFERENCE.jpg` is a visual reference for the login page layout. Use it as guidance for the login panel only.

Important:
- Keep the existing site logo exactly unchanged and in its existing position.
- Do not generate a new logo.
- Add the login/sign-up section below the existing logo, following the reference's clean, white, professional, rounded-card appearance.
- Preserve the rest of the existing website and its front page. Do not replace the entire front page with a login screen.
- Use the reference layout as inspiration, not as permission to alter the current brand identity.

Login page content:
- Heading: “Welcome Back!”
- Subtitle: “Sign in to continue to your account”
- Continue with Google button with official Google identity asset/branding
- Continue with Microsoft button with official Microsoft identity asset/branding
- Continue with Phone Number button with phone icon
- Divider “OR”
- Email address field
- Password field
- Show/hide password control
- Forgot Password link
- Primary blue Sign In button
- Create New Account / Sign Up link
- Corresponding registration experience

Design:
- Clean white background
- Professional rounded card and buttons
- Blue primary action
- Clear focus, hover, loading, success, and error states
- Responsive mobile, tablet, and desktop layouts
- Accessible labels, keyboard navigation, and readable contrast
- Use existing app typography, spacing, colors, and components where possible
- Do not change the existing logo or unrelated pages

## F. AUTHENTICATION — FIX THE REAL EMAIL / LOGIN FAILURE

The current Student Login / Sign-Up and email verification flow is reported to be failing: verification email/code is not arriving and login is not completing. Diagnose and fix the existing implementation rather than creating a visual-only login page.

First inspect the actual authentication provider and current implementation. Preserve the existing auth architecture. If Firebase Authentication is already the project's configured provider, repair and correctly configure Firebase Email/Password, Google, and Phone authentication. If the project uses another provider, do not silently migrate or introduce a second competing auth system; explain the migration risk and use the existing provider unless an explicit migration is approved.

Required flows:
1. Email/password registration
2. Email verification message delivery
3. Email verification link/code handling
4. Email/password sign-in
5. Forgot password / password reset
6. Google OAuth sign-in
7. Microsoft OAuth sign-in using a supported provider and correctly configured redirect/callback URLs
8. Phone number sign-in with OTP
9. Sign out and session persistence
10. Correct student/admin role handling and dashboard routing

Email delivery diagnosis must include:
- Provider configuration and project environment
- Authorized domains
- Sender identity and domain verification where applicable
- SMTP/API provider settings
- Redirect/action URLs and callback URLs
- Email template configuration
- Provider logs and delivery/rejection/bounce status where available
- Rate limits, spam restrictions, and invalid recipient handling
- Correct client/server environment variables without exposing secrets

Important email behavior:
- Trigger the actual verification email from the authentication provider.
- Show “Email sent” only after the provider confirms the request was accepted.
- Do not claim guaranteed inbox delivery merely because an API request succeeded.
- Show useful errors if sending fails; support safe retry and resend cooldown.
- Do not print OTPs, passwords, private tokens, or secrets in logs.
- Never expose private API keys or service credentials in frontend code.
- Do not create a fake OTP or fake success state.
- Do not promise to automatically open the user's email app. Provide a clear “Check your email” message and a safe “Resend verification email” action.
- Ensure verification links return to the correct application route.
- Ensure a verified student can sign in and reach the correct existing Student Dashboard.

Phone authentication:
- Use the provider's real OTP flow.
- Validate phone number format and country code.
- Include resend cooldown and clear invalid/expired OTP errors.
- Configure required anti-abuse protections (such as reCAPTCHA if required by the provider).

OAuth:
- Use official provider flows and official branding assets in accordance with provider brand guidelines.
- Configure authorized origins, redirect URIs, scopes, and callback handling.
- Handle cancellation, denied consent, and provider errors gracefully.
- Do not simulate OAuth with a button-only implementation.

## G. COURSE DISCOVERY / ADMIN MANAGEMENT

Keep and extend the existing admin experience; do not replace it.

Provide authorized administrators with the ability to:
- View domain-wise and total course counts
- Add/edit course details
- Assign courses to the correct domain
- Manage syllabus, modules, and lessons
- Add Tamil/English YouTube video references
- Review and approve suggested courses/videos
- Reject unsuitable or duplicate suggestions
- Publish/unpublish records
- Identify missing course details and missing language videos

Any automated course discovery must:
- Use a real configured data source/API or a documented manual import process
- Avoid duplicate records
- Verify relevance and source details
- Keep new records pending approval until reviewed
- Never create empty or fabricated courses merely to inflate counts

## H. TESTING / ACCEPTANCE CHECKLIST

Run tests and report actual outcomes for:

Existing project preservation:
- Existing logo unchanged (same asset, dimensions, colors, and placement)
- Existing front page and navigation still work
- Existing features and pages still work
- Existing student records, enrollments, and courses preserved
- No unrelated database/schema changes

Course experience:
- All supplied catalogue entries appear under the correct domain
- Domain click filters the correct courses
- Course click opens the correct details page
- Details and syllabus display correctly
- Course share link opens the correct course
- Tamil and English video sections behave correctly
- YouTube links open the original YouTube video
- Missing videos are handled without broken placeholders
- Search, filters, and pagination work
- Domain and course counts reflect actual data

Authentication:
- Student signup
- Real verification email request
- Resend verification
- Verification callback/link
- Verified student login
- Forgot/reset password
- Google sign-in
- Microsoft sign-in
- Phone OTP
- Session persistence and logout
- Correct student dashboard redirect
- Error states and loading states

Responsive/accessibility:
- Mobile, tablet, and desktop layouts
- Keyboard navigation and accessible form labels
- No horizontal overflow or clipped controls

## I. IMPLEMENTATION WORKFLOW

1. Inspect and summarize the existing project architecture and risks.
2. Identify the exact files/components/database tables that need changes.
3. Create a backup/restore point.
4. Implement only the requested additive changes.
5. Use safe migrations and preserve existing data.
6. Run relevant automated tests and manual flow checks.
7. Fix regressions before completion.
8. Provide a final report with:
   - Files changed
   - Database migrations performed
   - Existing features verified
   - Actual domain/course counts
   - Course entries added or mapped
   - Tamil and English video coverage
   - Authentication provider used
   - Email provider test result and any remaining configuration required
   - Google/Microsoft/Phone test results
   - Tests passed/failed
   - Any unresolved issue

FINAL RULE:
Do not rebuild the website. Do not change the existing logo. Do not remove existing requirements or features. Only implement the requested course catalogue/hierarchy/details/sharing/video functionality and login/sign-up/authentication fixes in the existing project. If credentials, API keys, OAuth configuration, YouTube API access, or email-provider settings are missing, identify exactly what is missing and ask the owner to configure it securely; never fabricate credentials or claim completion.
