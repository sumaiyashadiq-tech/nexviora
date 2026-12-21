'use client';

import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function PdfMaterialCard({
  materialId,
  title,
  description,
  languageStyle,
  version,
}: {
  materialId: string;
  title: string;
  description: string | null;
  languageStyle: string;
  version: number;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleOpenPdf() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/materials/pdf/${materialId}`, {
        cache: 'no-store',
      });
      const json = (await res.json()) as { signedUrl?: string; error?: string };
      if (!res.ok || !json.signedUrl) {
        setError(json.error ?? 'Could not access PDF material.');
        return;
      }
      window.open(json.signedUrl, '_blank', 'noopener,noreferrer');
    } catch {
      setError('Network error while requesting PDF access.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <FileText
            className="h-4 w-4 shrink-0 text-[var(--accent-ai)]"
            aria-hidden="true"
          />
          <p className="text-sm font-semibold">{title}</p>
          <Badge tone="ai">{languageStyle}</Badge>
          <span className="text-xs text-[var(--fg-muted)]">v{version}</span>
        </div>
        {description && (
          <p className="text-xs text-[var(--fg-muted)]">{description}</p>
        )}
        {error && (
          <p role="alert" className="text-xs text-[var(--danger)]">
            {error}
          </p>
        )}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleOpenPdf}
        disabled={loading}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{loading ? 'Opening...' : 'Open PDF'}</span>
      </Button>
    </div>
  );
}
