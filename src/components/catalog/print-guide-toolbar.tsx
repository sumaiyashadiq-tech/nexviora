'use client';

import { Printer, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function PrintGuideToolbar({ slug, title }: { slug: string; title: string }) {
  return (
    <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <Link
        href={`/courses/${slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to {title}</span>
      </Link>
      <Button type="button" onClick={() => window.print()}>
        <Printer className="h-4 w-4" aria-hidden="true" />
        <span>Print / Save as PDF</span>
      </Button>
    </div>
  );
}
