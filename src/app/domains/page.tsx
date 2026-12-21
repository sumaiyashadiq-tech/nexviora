import { ShellWrapper } from '@/components/shell-wrapper';
import { Badge } from '@/components/ui/badge';
import { DomainsBrowser } from '@/components/catalog/domains-browser';
import { AG_CATALOG_COURSES, AG_CATALOG_DOMAINS } from '@/data/ag-course-catalog';

export default function DomainsPage() {
  return (
    <ShellWrapper>
      <div className="space-y-6">
        <div className="space-y-2">
          <Badge tone="career">
            {AG_CATALOG_DOMAINS.length} Domains · {AG_CATALOG_COURSES.length} Exact Catalogue Courses
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            Explore Learning Domains
          </h1>
          <p className="max-w-3xl text-sm text-[var(--fg-muted)]">
            Browse every course under its exact domain (Domain → Course → Details). Counts reflect actual catalogue records without hardcoded or fabricated entries.
          </p>
        </div>
        <DomainsBrowser />
      </div>
    </ShellWrapper>
  );
}
