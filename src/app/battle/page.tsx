import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { BattleWorkbench } from '@/components/battle/battle-workbench';

export default async function BattlePage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string; code?: string }>;
}) {
  const params = await searchParams;
  return (
    <ShellWrapper>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-2">
          <Badge tone="ai">Fair Play · Zero Pay-to-Win</Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            Two-Player Course Battle
          </h1>
          <p className="text-sm text-[var(--fg-muted)]">
            Create a room with an expiring invite code or shareable link, invite a friend, and compete on the exact same synchronized questions scored authoritatively by the server.
          </p>
        </div>
        <BattleWorkbench initialCourseSlug={params.course} initialJoinCode={params.code} />
      </div>
    </ShellWrapper>
  );
}
