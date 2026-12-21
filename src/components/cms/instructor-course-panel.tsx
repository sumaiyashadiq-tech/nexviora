'use client';

import { useActionState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import {
  archiveMaterialAction,
  archiveSessionAction,
  createSessionAction,
  decideEnrollmentAction,
  reorderSessionAction,
  updateCourseMetaAction,
  type CmsActionState,
} from '@/features/cms/actions';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AudioLectureUploader, PdfMaterialUploader } from './media-uploaders';
import { InlineActionForm } from './inline-action-form';

const initialState: CmsActionState = {};
const inputClass =
  'mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-[var(--accent-career)] focus:outline-none';

function StatusNotice({ state }: { state: CmsActionState }) {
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

export function InstructorCoursePanel({
  course,
  sessions,
  audioLectures,
  studyMaterials,
  pendingEnrollments,
}: {
  course: {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    difficulty: string | null;
    duration: string | null;
    approval_required: boolean;
  };
  sessions: {
    id: string;
    title: string;
    description: string | null;
    objectives: string[];
    youtube_url: string | null;
    sort_order: number;
    status: string;
  }[];
  audioLectures: {
    id: string;
    session_id: string | null;
    title: string;
    version: number;
    status: string;
  }[];
  studyMaterials: {
    id: string;
    session_id: string | null;
    title: string;
    language_style: string;
    version: number;
    status: string;
  }[];
  pendingEnrollments: {
    id: string;
    user_id: string;
    created_at: string;
  }[];
}) {
  const [metaState, metaAction, metaPending] = useActionState(
    updateCourseMetaAction,
    initialState,
  );
  const [sessionState, sessionAction, sessionPending] = useActionState(
    createSessionAction,
    initialState,
  );

  const activeSessions = sessions.filter((s) => s.status === 'active');

  return (
    <div className="space-y-8">
      {/* Course Overview Editor */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="text-lg font-semibold">Course Overview</h2>
        <form action={metaAction} className="mt-4 space-y-3">
          <input type="hidden" name="courseId" value={course.id} />
          <StatusNotice state={metaState} />
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="meta-title" className="block text-xs font-medium">
                Title
              </label>
              <input
                id="meta-title"
                name="title"
                defaultValue={course.title}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="meta-diff" className="block text-xs font-medium">
                Level
              </label>
              <select
                id="meta-diff"
                name="difficulty"
                defaultValue={course.difficulty ?? 'Beginner'}
                className={inputClass}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="meta-dur" className="block text-xs font-medium">
                Duration
              </label>
              <input
                id="meta-dur"
                name="duration"
                defaultValue={course.duration ?? ''}
                className={inputClass}
              />
            </div>
            <label className="mt-6 inline-flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                name="approvalRequired"
                defaultChecked={course.approval_required}
              />
              <span>Require instructor/admin approval for new enrollments</span>
            </label>
          </div>

          <div>
            <label htmlFor="meta-desc" className="block text-xs font-medium">
              Description
            </label>
            <textarea
              id="meta-desc"
              name="description"
              rows={3}
              required
              defaultValue={course.description ?? ''}
              className={inputClass}
            />
          </div>

          <Button type="submit" disabled={metaPending}>
            {metaPending ? 'Saving...' : 'Save course details'}
          </Button>
        </form>
      </section>

      {/* Pending Enrollments */}
      {pendingEnrollments.length > 0 && (
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">
            Pending Enrollment Requests ({pendingEnrollments.length})
          </h2>
          <div className="mt-4 space-y-2">
            {pendingEnrollments.map((req) => (
              <div
                key={req.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm"
              >
                <span className="font-mono text-xs text-[var(--fg-muted)]">
                  Student ID: {req.user_id}
                </span>
                <div className="flex gap-2">
                  <InlineActionForm
                    action={decideEnrollmentAction}
                    fields={{
                      courseId: course.id,
                      enrollmentId: req.id,
                      decision: 'active',
                    }}
                    variant="primary"
                    label="Approve"
                  />
                  <InlineActionForm
                    action={decideEnrollmentAction}
                    fields={{
                      courseId: course.id,
                      enrollmentId: req.id,
                      decision: 'rejected',
                    }}
                    label="Reject"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sessions Manager */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Add Ordered Session</h2>
          <form action={sessionAction} className="mt-4 space-y-3">
            <input type="hidden" name="courseId" value={course.id} />
            <StatusNotice state={sessionState} />
            <div>
              <label htmlFor="sess-title" className="block text-xs font-medium">
                Session title
              </label>
              <input id="sess-title" name="title" required className={inputClass} />
            </div>
            <div>
              <label htmlFor="sess-desc" className="block text-xs font-medium">
                Description
              </label>
              <textarea id="sess-desc" name="description" rows={2} className={inputClass} />
            </div>
            <div>
              <label htmlFor="sess-obj" className="block text-xs font-medium">
                Learning objectives (one per line)
              </label>
              <textarea id="sess-obj" name="objectivesText" rows={3} className={inputClass} />
            </div>
            <div>
              <label htmlFor="sess-yt" className="block text-xs font-medium">
                Optional supporting YouTube URL (must be https://)
              </label>
              <input
                id="sess-yt"
                name="youtubeUrl"
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                className={inputClass}
              />
            </div>
            <Button type="submit" disabled={sessionPending}>
              {sessionPending ? 'Adding...' : 'Add session'}
            </Button>
          </form>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">
            Sessions ({sessions.length})
          </h2>
          <div className="mt-4 space-y-2.5">
            {sessions.map((s, idx) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-sm"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold truncate">
                      {idx + 1}. {s.title}
                    </span>
                    <Badge tone={s.status === 'active' ? 'success' : 'warning'}>
                      {s.status}
                    </Badge>
                  </div>
                  {s.youtube_url && (
                    <p className="truncate text-xs text-[var(--fg-muted)]">
                      Supporting video attached
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <InlineActionForm
                    action={reorderSessionAction}
                    fields={{
                      courseId: course.id,
                      sessionId: s.id,
                      direction: 'up',
                    }}
                    variant="ghost"
                    ariaLabel={`Move ${s.title} up`}
                    disabled={idx === 0}
                    label={<ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />}
                  />
                  <InlineActionForm
                    action={reorderSessionAction}
                    fields={{
                      courseId: course.id,
                      sessionId: s.id,
                      direction: 'down',
                    }}
                    variant="ghost"
                    ariaLabel={`Move ${s.title} down`}
                    disabled={idx === sessions.length - 1}
                    label={<ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />}
                  />
                  <InlineActionForm
                    action={archiveSessionAction}
                    fields={{
                      courseId: course.id,
                      sessionId: s.id,
                      nextStatus: s.status === 'active' ? 'archived' : 'active',
                    }}
                    label={s.status === 'active' ? 'Archive' : 'Restore'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Lectures & Tanglish PDF Uploaders */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
          <div>
            <h2 className="text-lg font-semibold">Voice Lectures (Private Audio)</h2>
            <p className="text-xs text-[var(--fg-muted)]">
              Upload audio or record directly in-browser. Stored privately with enrollment-checked access.
            </p>
          </div>
          <AudioLectureUploader courseId={course.id} sessions={activeSessions} />
          <div className="space-y-2 border-t border-[var(--border)] pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Uploaded Voice Lectures ({audioLectures.length})
            </h3>
            {audioLectures.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {a.title} (v{a.version})
                  </p>
                  <span className="text-[var(--fg-muted)]">{a.status}</span>
                </div>
                <InlineActionForm
                  action={archiveMaterialAction}
                  fields={{
                    courseId: course.id,
                    kind: 'audio',
                    itemId: a.id,
                    nextStatus: a.status === 'active' ? 'archived' : 'active',
                  }}
                  label={a.status === 'active' ? 'Archive' : 'Restore'}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
          <div>
            <h2 className="text-lg font-semibold">Study Materials (Tanglish PDFs)</h2>
            <p className="text-xs text-[var(--fg-muted)]">
              Upload versioned Tanglish/bilingual PDF study guides with server-side signature validation.
            </p>
          </div>
          <PdfMaterialUploader courseId={course.id} sessions={activeSessions} />
          <div className="space-y-2 border-t border-[var(--border)] pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Uploaded PDFs ({studyMaterials.length})
            </h3>
            {studyMaterials.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {m.title} · {m.language_style} (v{m.version})
                  </p>
                  <span className="text-[var(--fg-muted)]">{m.status}</span>
                </div>
                <InlineActionForm
                  action={archiveMaterialAction}
                  fields={{
                    courseId: course.id,
                    kind: 'pdf',
                    itemId: m.id,
                    nextStatus: m.status === 'active' ? 'archived' : 'active',
                  }}
                  label={m.status === 'active' ? 'Archive' : 'Restore'}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
