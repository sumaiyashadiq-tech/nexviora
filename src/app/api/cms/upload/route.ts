import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getCurrentActor } from '@/server/services/auth';
import { verifyCourseInstructorAccess } from '@/server/services/cms';
import {
  LANGUAGE_STYLES,
  sanitizeStorageFileName,
  validateAudioFileMeta,
  validatePdfFileMetaAndHeader,
} from '@/lib/validation/cms';

const metaSchema = z.object({
  kind: z.enum(['audio', 'pdf']),
  courseId: z.string().uuid(),
  sessionId: z.string().uuid().optional().or(z.literal('')),
  title: z.string().trim().min(2).max(140),
  description: z.string().trim().max(500).optional().or(z.literal('')),
  languageStyle: z.enum(LANGUAGE_STYLES).default('tanglish'),
  durationSeconds: z.coerce.number().int().min(0).max(36000).optional(),
});

export async function POST(request: Request) {
  const actor = await getCurrentActor();
  if (!actor) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (actor.role !== 'instructor' && actor.role !== 'super_admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Expected multipart form data.' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'File upload is required.' }, { status: 400 });
  }

  const parsed = metaSchema.safeParse({
    kind: formData.get('kind'),
    courseId: formData.get('courseId'),
    sessionId: formData.get('sessionId') ?? '',
    title: formData.get('title'),
    description: formData.get('description') ?? '',
    languageStyle: formData.get('languageStyle') ?? 'tanglish',
    durationSeconds: formData.get('durationSeconds') || undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid upload metadata.' },
      { status: 400 },
    );
  }

  const allowed = await verifyCourseInstructorAccess(actor, parsed.data.courseId);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Forbidden: not assigned to this course.' },
      { status: 403 },
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);

  if (parsed.data.kind === 'audio') {
    const check = validateAudioFileMeta(file.name, file.type, file.size);
    if (!check.ok) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }
  } else {
    const check = validatePdfFileMetaAndHeader(
      file.name,
      file.type,
      file.size,
      bytes.slice(0, 8),
    );
    if (!check.ok) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }
  }

  const supabase = await createClient();
  const sessionFolder = parsed.data.sessionId || 'general';
  const safeName = sanitizeStorageFileName(file.name);
  const storagePath = `${parsed.data.courseId}/${sessionFolder}/${Date.now()}-${safeName}`;
  const bucket =
    parsed.data.kind === 'audio' ? 'voice-lectures' : 'study-materials';

  const normalizedMime = file.type.split(';')[0]?.trim().toLowerCase() || file.type;

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(storagePath, bytes, {
      contentType: normalizedMime,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json(
      { error: `Storage upload failed: ${uploadError.message}` },
      { status: 500 },
    );
  }

  if (parsed.data.kind === 'audio') {
    const { count: existingCount } = await supabase
      .from('audio_lectures')
      .select('id', { count: 'exact', head: true })
      .eq('course_id', parsed.data.courseId)
      .eq('title', parsed.data.title);

    const nextVersion = (existingCount ?? 0) + 1;

    const { data: inserted, error: dbError } = await supabase
      .from('audio_lectures')
      .insert({
        course_id: parsed.data.courseId,
        session_id: parsed.data.sessionId || null,
        title: parsed.data.title,
        description: parsed.data.description || null,
        storage_path: storagePath,
        mime_type: file.type,
        file_size: file.size,
        duration_seconds: parsed.data.durationSeconds ?? null,
        version: nextVersion,
        status: 'active',
        created_by: actor.userId,
      })
      .select('id, title, version')
      .single();

    if (dbError) {
      await supabase.storage.from(bucket).remove([storagePath]);
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, item: inserted }, { status: 201 });
  }

  const { count: pdfExistingCount } = await supabase
    .from('study_materials')
    .select('id', { count: 'exact', head: true })
    .eq('course_id', parsed.data.courseId)
    .eq('title', parsed.data.title);

  const { data: insertedPdf, error: pdfDbError } = await supabase
    .from('study_materials')
    .insert({
      course_id: parsed.data.courseId,
      session_id: parsed.data.sessionId || null,
      title: parsed.data.title,
      description: parsed.data.description || null,
      storage_path: storagePath,
      mime_type: file.type,
      file_size: file.size,
      language_style: parsed.data.languageStyle,
      version: (pdfExistingCount ?? 0) + 1,
      status: 'active',
      created_by: actor.userId,
    })
    .select('id, title, version, language_style')
    .single();

  if (pdfDbError) {
    await supabase.storage.from(bucket).remove([storagePath]);
    return NextResponse.json({ error: pdfDbError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, item: insertedPdf }, { status: 201 });
}
