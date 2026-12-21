'use client';

import { useSyncExternalStore, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CONSENT_EVENT = 'ss-consent-updated';

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_EVENT, cb);
  return () => window.removeEventListener(CONSENT_EVENT, cb);
}

function getSnapshot(): boolean {
  try {
    return Boolean(localStorage.getItem('ss_consent_v1'));
  } catch {
    return true;
  }
}

function getServerSnapshot(): boolean {
  return true;
}

export function ConsentBanner() {
  const hasDecided = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [saving, setSaving] = useState(false);

  if (hasDecided) return null;

  async function record(decision: 'accepted' | 'declined') {
    setSaving(true);
    try {
      await fetch('/api/consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision, version: '2026-12-v1' }),
      });
      localStorage.setItem(
        'ss_consent_v1',
        JSON.stringify({
          decision,
          version: '2026-12-v1',
          recordedAt: new Date().toISOString(),
        }),
      );
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      role="region"
      aria-label="First-run Terms and Consent notice"
      className="no-print fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--ss-espresso)] p-4 text-[var(--ss-cream)] shadow-xl sm:right-auto"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5 text-xs">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ss-taupe)]" aria-hidden="true" />
          <p className="leading-relaxed">
            Welcome to <strong>Nexviora</strong>. Please review our{' '}
            <Link href="/terms" className="underline">
              Terms, Rules & Privacy Summary
            </Link>{' '}
            before using quizzes, battles, or account features.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={saving}
            onClick={() => void record('declined')}
          >
            Decline
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={saving}
            onClick={() => void record('accepted')}
          >
            Agree & Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
