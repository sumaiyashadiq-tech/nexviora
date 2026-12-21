import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { AdminCmsPanel } from '@/components/cms/admin-cms-panel';
import { RoleManagementPanel } from '@/components/cms/role-management-panel';
import { requireRoleArea } from '@/server/services/auth';
import { getBrandSettings } from '@/server/services/settings';
import { listAdminCmsOverview } from '@/server/services/cms';
import { getServiceRoleKey } from '@/lib/env';

export default async function AdminPage() {
  const actor = await requireRoleArea('admin', '/admin');
  const [brand, overview] = await Promise.all([
    getBrandSettings(),
    listAdminCmsOverview(),
  ]);

  const serviceKeyConfigured = getServiceRoleKey() !== null;

  return (
    <ShellWrapper>
      <div className="space-y-8">
        <div>
          <Badge tone="ai">Super Admin CMS</Badge>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Platform Administration & Course CMS
          </h1>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">
            Configure brand identity, manage categories across separate tracks, publish or draft courses, assign instructors, and govern roles with audit logging.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
              Courses in Catalog
            </p>
            <p className="mt-2 text-3xl font-bold">{overview.courses.length}</p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
              Categories
            </p>
            <p className="mt-2 text-3xl font-bold">{overview.categories.length}</p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
              Registered Profiles
            </p>
            <p className="mt-2 text-3xl font-bold">{overview.profiles.length}</p>
          </div>
        </section>

        <RoleManagementPanel
          currentUserId={actor.userId}
          serviceKeyConfigured={serviceKeyConfigured}
          profiles={overview.profiles}
          roleAudit={overview.roleAudit}
        />

        <AdminCmsPanel
          brand={brand}
          categories={overview.categories}
          courses={overview.courses}
          instructors={overview.instructors}
        />
      </div>
    </ShellWrapper>
  );
}
