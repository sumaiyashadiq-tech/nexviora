'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import {
  assignInstructorAction,
  createCategoryAction,
  createCourseAction,
  toggleCategoryPublishedAction,
  toggleCoursePublishAction,
  updateBrandSettingsAction,
  type CmsActionState,
} from '@/features/cms/actions';
import type { BrandSettings } from '@/server/services/settings';
import { Button, buttonClasses } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TRACK_METADATA, type LearningTrack } from '@/lib/utils';
import { InlineActionForm } from './inline-action-form';

const initialState: CmsActionState = {};
const inputClass =
  'mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-[var(--accent-career)] focus:outline-none';

function ActionAlert({ state }: { state: CmsActionState }) {
  if (state.error) {
    return (
      <p role="alert" className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-medium text-[var(--danger)]">
        {state.error}
      </p>
    );
  }
  if (state.success) {
    return (
      <p role="status" className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-medium text-[var(--success)]">
        {state.success}
      </p>
    );
  }
  return null;
}

export function AdminCmsPanel({
  brand,
  categories,
  courses,
  instructors,
}: {
  brand: BrandSettings;
  categories: {
    id: string;
    name: string;
    slug: string;
    track: string;
    is_published: boolean;
    sort_order: number;
  }[];
  courses: {
    id: string;
    title: string;
    slug: string;
    track: string;
    published: boolean;
    approval_required: boolean;
    categoryName: string;
  }[];
  instructors: {
    id: string;
    full_name: string;
    role: string;
  }[];
}) {
  const [brandState, brandAction, brandPending] = useActionState(
    updateBrandSettingsAction,
    initialState,
  );
  const [catState, catAction, catPending] = useActionState(
    createCategoryAction,
    initialState,
  );
  const [courseState, courseAction, coursePending] = useActionState(
    createCourseAction,
    initialState,
  );
  const [assignState, assignAction, assignPending] = useActionState(
    assignInstructorAction,
    initialState,
  );

  return (
    <div className="space-y-8">
      {/* Brand Settings */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-lg font-semibold">Platform Brand Configuration</h2>
        <p className="mt-1 text-xs text-[var(--fg-muted)]">
          Changes take effect across the app header, page titles, and footer without source edits.
        </p>

        <form action={brandAction} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <ActionAlert state={brandState} />
          </div>
          <div>
            <label htmlFor="brand-app-name" className="block text-xs font-medium">
              Academy display name
            </label>
            <input
              id="brand-app-name"
              name="appName"
              defaultValue={brand.appName}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="brand-logo-url" className="block text-xs font-medium">
              Logo URL (optional HTTPS)
            </label>
            <input
              id="brand-logo-url"
              name="logoUrl"
              type="url"
              defaultValue={brand.logoUrl ?? ''}
              placeholder="https://..."
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="brand-tagline" className="block text-xs font-medium">
              Tagline
            </label>
            <input
              id="brand-tagline"
              name="tagline"
              defaultValue={brand.tagline}
              required
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={brandPending}>
              {brandPending ? 'Saving brand...' : 'Save brand settings'}
            </Button>
          </div>
        </form>
      </section>

      {/* Categories */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Create Category</h2>
          <p className="mt-1 text-xs text-[var(--fg-muted)]">
            Keep Career Paths, AI Fundamentals, AI Tools, and AI-Assisted Careers in separate tracks.
          </p>
          <form action={catAction} className="mt-4 space-y-3">
            <ActionAlert state={catState} />
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="cat-name" className="block text-xs font-medium">
                  Category name
                </label>
                <input id="cat-name" name="name" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="cat-slug" className="block text-xs font-medium">
                  Slug
                </label>
                <input
                  id="cat-slug"
                  name="slug"
                  required
                  placeholder="ux-research"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="cat-track" className="block text-xs font-medium">
                  Learning track
                </label>
                <select id="cat-track" name="track" defaultValue="career" className={inputClass}>
                  {(Object.keys(TRACK_METADATA) as LearningTrack[]).map((t) => (
                    <option key={t} value={t}>
                      {TRACK_METADATA[t].label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cat-order" className="block text-xs font-medium">
                  Sort order
                </label>
                <input
                  id="cat-order"
                  name="sortOrder"
                  type="number"
                  min={0}
                  defaultValue={0}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="cat-desc" className="block text-xs font-medium">
                Description
              </label>
              <input id="cat-desc" name="description" className={inputClass} />
            </div>
            <Button type="submit" disabled={catPending}>
              {catPending ? 'Creating...' : 'Create category'}
            </Button>
          </form>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">
            Existing Categories ({categories.length})
          </h2>
          <ul className="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
            {categories.map((cat) => (
              <li
                key={cat.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{cat.name}</p>
                  <p className="truncate text-xs text-[var(--fg-muted)]">
                    {cat.track} · /{cat.slug}
                  </p>
                </div>
                <InlineActionForm
                  action={toggleCategoryPublishedAction}
                  fields={{
                    categoryId: cat.id,
                    nextPublished: String(!cat.is_published),
                  }}
                  label={cat.is_published ? 'Archive' : 'Publish'}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Create Course & Assign Instructor */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Create New Course</h2>
          <form action={courseAction} className="mt-4 space-y-3">
            <ActionAlert state={courseState} />
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="course-title" className="block text-xs font-medium">
                  Course title
                </label>
                <input id="course-title" name="title" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="course-slug" className="block text-xs font-medium">
                  URL slug
                </label>
                <input
                  id="course-slug"
                  name="slug"
                  required
                  placeholder="ux-research-foundations"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="course-category" className="block text-xs font-medium">
                  Category
                </label>
                <select id="course-category" name="categoryId" required className={inputClass}>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="course-track" className="block text-xs font-medium">
                  Track taxonomy
                </label>
                <select id="course-track" name="track" defaultValue="career" className={inputClass}>
                  {(Object.keys(TRACK_METADATA) as LearningTrack[]).map((t) => (
                    <option key={t} value={t}>
                      {TRACK_METADATA[t].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="course-diff" className="block text-xs font-medium">
                  Level
                </label>
                <select id="course-diff" name="difficulty" defaultValue="Beginner" className={inputClass}>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label htmlFor="course-dur" className="block text-xs font-medium">
                  Duration
                </label>
                <input
                  id="course-dur"
                  name="duration"
                  placeholder="6 weeks"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="course-pass" className="block text-xs font-medium">
                  Pass score (%)
                </label>
                <input
                  id="course-pass"
                  name="passScore"
                  type="number"
                  min={40}
                  max={100}
                  defaultValue={70}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="course-desc" className="block text-xs font-medium">
                Summary / Description
              </label>
              <textarea
                id="course-desc"
                name="description"
                rows={3}
                required
                className={inputClass}
              />
            </div>
            <div className="flex flex-wrap gap-5 pt-1 text-xs">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" name="approvalRequired" />
                <span>Require instructor/admin enrollment approval</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" name="published" />
                <span>Publish immediately</span>
              </label>
            </div>
            <Button type="submit" disabled={coursePending}>
              {coursePending ? 'Creating course...' : 'Create course'}
            </Button>
          </form>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Assign Course Instructor</h2>
          <p className="mt-1 text-xs text-[var(--fg-muted)]">
            Instructors can edit sessions, upload audio/PDFs, and approve enrollments only for assigned courses.
          </p>
          <form action={assignAction} className="mt-4 space-y-3">
            <ActionAlert state={assignState} />
            <div>
              <label htmlFor="assign-course" className="block text-xs font-medium">
                Course
              </label>
              <select id="assign-course" name="courseId" required className={inputClass}>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="assign-instructor" className="block text-xs font-medium">
                Instructor / Staff profile
              </label>
              {instructors.length === 0 ? (
                <p className="mt-1 text-xs text-[var(--fg-muted)]">
                  No active instructor profiles found yet. Promote a user to instructor first.
                </p>
              ) : (
                <select id="assign-instructor" name="instructorId" required className={inputClass}>
                  {instructors.map((inst) => (
                    <option key={inst.id} value={inst.id}>
                      {inst.full_name || inst.id} ({inst.role})
                    </option>
                  ))}
                </select>
              )}
            </div>
            <Button type="submit" disabled={assignPending || instructors.length === 0}>
              {assignPending ? 'Assigning...' : 'Assign instructor'}
            </Button>
          </form>
        </div>
      </section>

      {/* Courses Management Table */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-lg font-semibold">
          All Courses ({courses.length})
        </h2>
        <div className="mt-4 space-y-2.5">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{course.title}</span>
                  <Badge tone={course.published ? 'success' : 'warning'}>
                    {course.published ? 'Published' : 'Draft'}
                  </Badge>
                  {course.approval_required && (
                    <Badge tone="neutral">Approval required</Badge>
                  )}
                </div>
                <p className="text-xs text-[var(--fg-muted)]">
                  {course.categoryName} · {course.track} · /{course.slug}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/instructor/courses/${course.id}`}
                  className={buttonClasses('outline', 'sm')}
                >
                  Manage sessions & media
                </Link>
                <InlineActionForm
                  action={toggleCoursePublishAction}
                  fields={{
                    courseId: course.id,
                    nextPublished: String(!course.published),
                  }}
                  variant="secondary"
                  label={course.published ? 'Move to draft' : 'Publish'}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
