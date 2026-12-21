'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, Mic, Square, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

const inputClass =
  'mt-1 block w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-[var(--accent-career)] focus:outline-none';

type SessionOption = { id: string; title: string };

export function AudioLectureUploader({
  courseId,
  sessions,
}: {
  courseId: string;
  sessions: SessionOption[];
}) {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [sessionId, setSessionId] = useState(sessions[0]?.id ?? '');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordError, setRecordError] = useState<string | null>(null);
  const [status, setStatus] = useState<{ error?: string; success?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  async function startRecording() {
    setRecordError(null);
    if (
      typeof window === 'undefined' ||
      typeof MediaRecorder === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setRecordError(
        'In-browser audio recording is not supported in this browser. Please upload an MP3, M4A, WAV, WebM, or OGG file instead.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : 'audio/ogg';
      const recorder = new MediaRecorder(stream, { mimeType });
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: mimeType });
        const ext = mimeType.includes('webm') ? 'webm' : 'ogg';
        const recordedFile = new File([blob], `recorded-lecture.${ext}`, {
          type: mimeType,
        });
        setFile(recordedFile);
        setRecording(false);
      };

      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setRecordError(
        'Microphone permission was denied or no recording device was found. You can still upload an audio file.',
      );
    }
  }

  function stopRecording() {
    recorderRef.current?.stop();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setStatus({ error: 'Please select or record an audio file first.' });
      return;
    }
    setSubmitting(true);
    setStatus({});

    const fd = new FormData();
    fd.append('kind', 'audio');
    fd.append('courseId', courseId);
    if (sessionId) fd.append('sessionId', sessionId);
    fd.append('title', title);
    fd.append('description', description);
    fd.append('file', file);

    try {
      const res = await fetch('/api/cms/upload', { method: 'POST', body: fd });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus({ error: json.error ?? 'Audio upload failed.' });
      } else {
        setStatus({ success: 'Voice lecture uploaded to private storage.' });
        setTitle('');
        setDescription('');
        setFile(null);
        router.refresh();
      }
    } catch {
      setStatus({ error: 'Network error during audio upload.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {status.error && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-[var(--danger)]">
          {status.error}
        </p>
      )}
      {status.success && (
        <p role="status" className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-[var(--success)]">
          {status.success}
        </p>
      )}
      {recordError && (
        <p role="alert" className="rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
          {recordError}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="audio-title" className="block text-xs font-medium">
            Voice lecture title
          </label>
          <input
            id="audio-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Session 1 — Role Walkthrough (Tanglish)"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="audio-session" className="block text-xs font-medium">
            Target session
          </label>
          <select
            id="audio-session"
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            className={inputClass}
          >
            <option value="">Course-wide</option>
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="audio-desc" className="block text-xs font-medium">
          Notes / summary (optional)
        </label>
        <input
          id="audio-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium hover:bg-[var(--surface-muted)]">
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>{file ? file.name : 'Choose audio file (MP3/M4A/WAV/WebM)'}</span>
          <input
            type="file"
            accept=".mp3,.m4a,.wav,.webm,.ogg,audio/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="sr-only"
          />
        </label>

        {!recording ? (
          <Button type="button" variant="outline" size="sm" onClick={startRecording}>
            <Mic className="h-4 w-4" aria-hidden="true" />
            <span>Record in browser</span>
          </Button>
        ) : (
          <Button type="button" variant="secondary" size="sm" onClick={stopRecording}>
            <Square className="h-4 w-4 text-red-600" aria-hidden="true" />
            <span>Stop recording</span>
          </Button>
        )}
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? 'Uploading audio...' : 'Upload voice lecture'}
      </Button>
    </form>
  );
}

export function PdfMaterialUploader({
  courseId,
  sessions,
}: {
  courseId: string;
  sessions: SessionOption[];
}) {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [sessionId, setSessionId] = useState(sessions[0]?.id ?? '');
  const [languageStyle, setLanguageStyle] = useState<'tanglish' | 'bilingual' | 'english'>('tanglish');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<{ error?: string; success?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setStatus({ error: 'Please select a PDF file first.' });
      return;
    }
    setSubmitting(true);
    setStatus({});

    const fd = new FormData();
    fd.append('kind', 'pdf');
    fd.append('courseId', courseId);
    if (sessionId) fd.append('sessionId', sessionId);
    fd.append('title', title);
    fd.append('description', description);
    fd.append('languageStyle', languageStyle);
    fd.append('file', file);

    try {
      const res = await fetch('/api/cms/upload', { method: 'POST', body: fd });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus({ error: json.error ?? 'PDF upload failed.' });
      } else {
        setStatus({ success: 'Study material PDF uploaded privately.' });
        setTitle('');
        setDescription('');
        setFile(null);
        router.refresh();
      }
    } catch {
      setStatus({ error: 'Network error during PDF upload.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {status.error && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-[var(--danger)]">
          {status.error}
        </p>
      )}
      {status.success && (
        <p role="status" className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-[var(--success)]">
          {status.success}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="pdf-title" className="block text-xs font-medium">
            Study guide title
          </label>
          <input
            id="pdf-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Tanglish Guide — Glossary & Practice Questions"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pdf-style" className="block text-xs font-medium">
            Language style
          </label>
          <select
            id="pdf-style"
            value={languageStyle}
            onChange={(e) =>
              setLanguageStyle(e.target.value as 'tanglish' | 'bilingual' | 'english')
            }
            className={inputClass}
          >
            <option value="tanglish">Tanglish</option>
            <option value="bilingual">Bilingual</option>
            <option value="english">English</option>
          </select>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="pdf-session" className="block text-xs font-medium">
            Target session
          </label>
          <select
            id="pdf-session"
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            className={inputClass}
          >
            <option value="">Course-wide</option>
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pdf-desc" className="block text-xs font-medium">
            Notes (optional)
          </label>
          <input
            id="pdf-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium hover:bg-[var(--surface-muted)]">
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>{file ? file.name : 'Choose PDF file (max 25 MB)'}</span>
          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="sr-only"
          />
        </label>
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? 'Uploading PDF...' : 'Upload PDF material'}
      </Button>
    </form>
  );
}
