'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { Button, buttonClasses } from '@/components/ui/button';

export function TermsConsentActions() {
  const [status, setStatus] = useState<'idle' | 'accepted' | 'declined' | 'error'>('idle');
  const [saving, setSaving] = useState(false);

  async function submitDecision(decision: 'accepted' | 'declined') {
    setSaving(true);
    try {
      const res = await fetch('/api/consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision, version: '2026-12-v1' }),
      });
      if (!res.ok) {
        setStatus('error');
        return;
      }
      localStorage.setItem(
        'ss_consent_v1',
        JSON.stringify({
          decision,
          version: '2026-12-v1',
          recordedAt: new Date().toISOString(),
        }),
      );
      window.dispatchEvent(new Event('ss-consent-updated'));
      setStatus(decision);
    } catch {
      setStatus('error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      {status === 'accepted' && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--accent-career-soft)] p-4 text-sm"
        >
          <span className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Consent recorded (version 2026-12-v1).
          </span>
          <Link href="/domains" className={buttonClasses('primary', 'sm')}>
            Explore 12 Domains
          </Link>
        </div>
      )}

      {status === 'declined' && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 text-sm"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            You declined optional consent. You may still browse public overview pages, or return here anytime to agree before using quizzes and account-specific features.
          </span>
        </div>
      )}

      {status === 'error' && (
        <p role="alert" className="text-sm font-medium text-[var(--danger)]">
          Could not record consent. Please try again.
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          size="lg"
          disabled={saving}
          onClick={() => void submitDecision('accepted')}
        >
          Agree & Continue
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          disabled={saving}
          onClick={() => void submitDecision('declined')}
        >
          Decline
        </Button>
      </div>
    </div>
  );
}
