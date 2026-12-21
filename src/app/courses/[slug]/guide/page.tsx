import { notFound } from 'next/navigation';
import { ShellWrapper } from '@/components/shell-wrapper';
import { TanglishGuideView } from '@/components/catalog/tanglish-guide-view';
import { getCourseEnrichment } from '@/data/course-enrichment';

export default async function TanglishGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const enrichment = getCourseEnrichment(slug);

  if (!enrichment) {
    notFound();
  }

  return (
    <ShellWrapper>
      <TanglishGuideView enrichment={enrichment} />
    </ShellWrapper>
  );
}
