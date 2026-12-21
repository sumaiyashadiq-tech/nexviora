'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  Grid2x2,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  UserCircle,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AuthenticatedActor } from '@/server/services/auth';
import type { BrandSettings } from '@/server/services/settings';
import { ROLE_LABELS } from '@/lib/permissions/roles';
import { logoutAction } from '@/features/auth/actions';
import { ThemeToggle } from './theme-toggle';
import { OnboardingTourLauncher } from './onboarding/onboarding-tour';
import { Badge } from './ui/badge';
import { buttonClasses } from './ui/button';
import { BrandLockup } from './brand-lockup';

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  matchExact?: boolean;
};

export function AppShell({
  actor,
  brand,
  children,
}: {
  actor: AuthenticatedActor | null;
  brand: BrandSettings;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [drawerState, setDrawerState] = useState<{
    open: boolean;
    pathname: string;
  }>({ open: false, pathname });

  const mobileOpen = drawerState.open && drawerState.pathname === pathname;

  const setMobileOpen = (open: boolean) => {
    setDrawerState({ open, pathname });
  };

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setDrawerState((s) => ({ ...s, open: false }));
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const primaryNav: NavItem[] = [
    { href: '/', label: 'Home', icon: Home, matchExact: true },
    { href: '/domains', label: '12 Domains', icon: Grid2x2 },
    { href: '/courses', label: 'All 21 Courses', icon: Compass },
    { href: '/skills', label: 'Skills', icon: Wrench },
    { href: '/courses?track=career', label: 'Career Academy', icon: BookOpen },
    { href: '/courses?track=ai_all', label: 'AI Academy', icon: Sparkles },
    { href: '/quizzes', label: 'Aptitude Quiz', icon: Trophy },
    { href: '/battle', label: '2P Battle', icon: Swords },
    { href: '/terms', label: 'Terms & Rules', icon: FileText },
  ];

  const learnerNav: NavItem[] = actor
    ? [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/my-learning', label: 'My Learning', icon: GraduationCap },
        { href: '/profile', label: 'Profile', icon: UserCircle },
      ]
    : [];

  const staffNav: NavItem[] = [];
  if (actor && (actor.role === 'instructor' || actor.role === 'super_admin')) {
    staffNav.push({
      href: '/instructor',
      label: 'Instructor Studio',
      icon: Users,
    });
  }
  if (actor && actor.role === 'super_admin') {
    staffNav.push({
      href: '/admin',
      label: 'Admin CMS',
      icon: Shield,
    });
  }

  function renderNavGroup(title: string, items: NavItem[]) {
    if (items.length === 0) return null;
    return (
      <div className="space-y-1">
        <p className="px-3 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
          {title}
        </p>
        <ul className="space-y-1">
          {items.map((item) => {
            const baseHref = item.href.split('?')[0];
            const active = item.matchExact
              ? pathname === baseHref
              : pathname === baseHref || pathname.startsWith(`${baseHref}/`);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-tour={
                    baseHref === '/domains'
                      ? 'domains'
                      : baseHref === '/courses'
                        ? 'courses'
                        : baseHref === '/quizzes'
                          ? 'quizzes'
                          : baseHref === '/battle'
                            ? 'battle'
                            : baseHref === '/dashboard'
                              ? 'dashboard'
                              : undefined
                  }
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'bg-[var(--accent-career-soft)] text-[var(--accent-career)]'
                      : 'text-[var(--fg-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--fg)]',
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between gap-6 p-4">
      <div className="space-y-6">
        <div className="px-1">
          <BrandLockup
            appName={brand.appName === 'SkillSphere Academy' ? 'Nexviora' : brand.appName}
            subtitle="Learning Companion"
          />
        </div>

        <nav aria-label="Main navigation" className="space-y-6">
          {renderNavGroup('Explore', primaryNav)}
          {renderNavGroup('Learning', learnerNav)}
          {renderNavGroup('Staff Workspace', staffNav)}
        </nav>
      </div>

      <div className="border-t border-[var(--border)] pt-4">
        {actor ? (
          <div className="space-y-3">
            <div className="rounded-lg bg-[var(--surface-muted)] p-3">
              <p className="truncate text-sm font-semibold text-[var(--fg)]">
                {actor.fullName}
              </p>
              <div className="mt-1 flex items-center gap-2">
                <Badge tone={actor.role === 'super_admin' ? 'ai' : 'career'}>
                  {ROLE_LABELS[actor.role]}
                </Badge>
              </div>
            </div>
            <form action={logoutAction}>
              <button
                type="submit"
                className={buttonClasses('outline', 'sm', 'w-full justify-start')}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <Link href="/login" className={buttonClasses('outline', 'sm')}>
              Sign in
            </Link>
            <Link href="/signup" className={buttonClasses('primary', 'sm')}>
              Create student account
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-career)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-career-fg)]"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:block">
          <div className="sticky top-0 h-screen overflow-y-auto">
            {sidebarContent}
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-40 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div
              className="fixed inset-0 bg-slate-950/50"
              onClick={() => setMobileOpen(false)}
            />
            <div className="relative z-50 w-72 max-w-[85vw] border-r border-[var(--border)] bg-[var(--surface)]">
              <div className="flex items-center justify-end p-2">
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--fg-muted)] hover:bg-[var(--surface-muted)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              {sidebarContent}
            </div>
          </div>
        )}

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/95 px-4 backdrop-blur-xs sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--surface-muted)] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="lg:hidden">
                <BrandLockup
                  appName={brand.appName === 'SkillSphere Academy' ? 'Nexviora' : brand.appName}
                  compact
                />
              </div>
              <span className="hidden text-xs text-[var(--fg-muted)] sm:inline">
                {brand.tagline}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <OnboardingTourLauncher />
              <ThemeToggle />
              {!actor ? (
                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    className={buttonClasses('ghost', 'sm', 'hidden sm:inline-flex')}
                  >
                    Sign in
                  </Link>
                  <Link href="/signup" className={buttonClasses('primary', 'sm')}>
                    Get started
                  </Link>
                </div>
              ) : (
                <Link
                  href="/dashboard"
                  className={buttonClasses('outline', 'sm', 'hidden sm:inline-flex')}
                >
                  My Dashboard
                </Link>
              )}
            </div>
          </header>

          <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
