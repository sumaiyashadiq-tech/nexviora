import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { TermsConsentActions } from '@/components/consent/terms-consent-actions';

export default function TermsPage() {
  return (
    <ShellWrapper>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="space-y-2">
          <Badge tone="career">Policy Version 2026-12-v1</Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            Terms, Rules & Privacy Summary
          </h1>
          <p className="text-sm text-[var(--fg-muted)]">
            Please read this plain-language summary before using Nexviora quizzes, battle rooms, voice assistant, or account features.
          </p>
        </div>

        <section className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm leading-relaxed">
          <div>
            <h2 className="text-base font-semibold">1. Platform Purpose</h2>
            <p className="mt-1 text-[var(--fg-muted)]">
              Nexviora is a private learning platform for non-coding career skills and practical AI education. Certificates issued here verify platform completion only and do not represent government or academic accreditation.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold">2. Career & Salary Evidence</h2>
            <p className="mt-1 text-[var(--fg-muted)]">
              Career pathways distinguish verified current vacancies from general employer targets and market estimates. Completing a course does not guarantee employment, placement, or a specific salary.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold">3. Privacy & Microphone Consent</h2>
            <p className="mt-1 text-[var(--fg-muted)]">
              We never record audio in the background. Voice input in the Robot Guide starts only when you click the microphone button and grant browser permission. Private quiz attempts, audio files, and study materials are protected by role-based access controls.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold">4. Assessment Integrity & Fair Play</h2>
            <p className="mt-1 text-[var(--fg-muted)]">
              Quizzes and 2-player battles use randomized question pools, shuffled options, and server-side scoring. Browser controls cannot fully prevent external cameras or second devices, so focus-loss notices are informational signals only and never punish assistive technology users.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold">5. Acceptable Use & Community Conduct</h2>
            <p className="mt-1 text-[var(--fg-muted)]">
              Respect fellow learners and instructors, do not share answer keys or attempt unauthorized access, and cite original sources when submitting portfolio work. You are free to discuss your honest learning experience with others.
            </p>
          </div>
        </section>

        <TermsConsentActions />
      </div>
    </ShellWrapper>
  );
}
