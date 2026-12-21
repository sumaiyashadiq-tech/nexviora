import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ShellWrapper } from '@/components/shell-wrapper';
import { SkillDetailClient } from '@/components/skills/skill-detail-client';
import { buildSkillGuide, fromSkillSlug } from '@/lib/skill-guide-builder';

export default async function SkillDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ name?: string; course?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const displayName = sp.name?.trim() || fromSkillSlug(slug);
  const guide = buildSkillGuide(displayName, sp.course?.trim());

  return (
    <ShellWrapper>
      <div className="space-y-6">
        <Link
          href="/skills"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Skills Directory</span>
        </Link>

        <SkillDetailClient guide={guide} />
      </div>
    </ShellWrapper>
  );
}
