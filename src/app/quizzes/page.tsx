import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { QuizWorkbench } from '@/components/quiz/quiz-workbench';

export default async function QuizzesPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const params = await searchParams;
  return (
    <ShellWrapper>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-2">
          <Badge tone="career">Domain-Specific Aptitude Engine</Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            Practice Aptitude Quiz
          </h1>
          <p className="text-sm text-[var(--fg-muted)]">
            Every domain uses tailored scenario-based questions. Answers are verified server-side and explanations appear only after submission.
          </p>
        </div>
        <QuizWorkbench initialCourseSlug={params.course} />
      </div>
    </ShellWrapper>
  );
}
