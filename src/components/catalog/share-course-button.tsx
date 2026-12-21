'use client';

import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ShareCourseButton({
  title,
  path,
}: {
  title: string;
  path: string;
}) {
  const [copied, setCopied] = useState(false);

  function getFullUrl(): string {
    if (typeof window === 'undefined') return path;
    return `${window.location.origin}${path}`;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(getFullUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard denied
    }
  }

  function handleWhatsApp() {
    const text = `Check out "${title}" on Nexviora: ${getFullUrl()}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  }

  function handleEmail() {
    const subject = `Course: ${title} — Nexviora`;
    const body = `Explore "${title}" on Nexviora:\n${getFullUrl()}`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function handleNativeShare() {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${title} — Nexviora`,
          text: `Explore "${title}" on Nexviora`,
          url: getFullUrl(),
        });
      } catch {
        // User cancelled share
      }
    } else {
      await handleCopy();
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this course">
      <Button type="button" variant="outline" size="sm" onClick={() => void handleCopy()}>
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        <span>{copied ? 'Link copied' : 'Copy link'}</span>
      </Button>
      <Button type="button" variant="outline" size="sm" onClick={handleWhatsApp}>
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>WhatsApp</span>
      </Button>
      <Button type="button" variant="outline" size="sm" onClick={handleEmail}>
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Email</span>
      </Button>
      <Button type="button" variant="outline" size="sm" onClick={() => void handleNativeShare()}>
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Share</span>
      </Button>
    </div>
  );
}
