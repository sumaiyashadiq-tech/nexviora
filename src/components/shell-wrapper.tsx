import { getCurrentActor } from '@/server/services/auth';
import { getBrandSettings } from '@/server/services/settings';
import { AppShell } from '@/components/app-shell';

export async function ShellWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [actor, brand] = await Promise.all([
    getCurrentActor(),
    getBrandSettings(),
  ]);

  return (
    <AppShell actor={actor} brand={brand}>
      {children}
    </AppShell>
  );
}
