-- Idempotent seed script for representative sessions across Career Academy and AI Academy courses
-- Safe to run multiple times without duplicating sessions.

INSERT INTO public.sessions (course_id, title, description, objectives, sort_order)
SELECT
  c.id,
  s.title,
  s.description,
  s.objectives::jsonb,
  s.sort_order
FROM public.courses c
CROSS JOIN LATERAL (
  VALUES
    (
      1,
      'Role Foundations & Real-World Scope',
      'Understand what ' || c.title || ' professionals actually do day-to-day, workplace expectations (including when coding is or is not expected), and entry-level opportunities.',
      '["Clarify core responsibilities and daily workflows","Identify key stakeholders and collaboration rituals","Understand employer expectations across team sizes"]'
    ),
    (
      2,
      'Core Frameworks, Tools & Workplace Examples',
      'Walk through practical beginner tools, templates, and realistic workplace scenarios used in ' || c.title || '.',
      '["Apply foundational frameworks to a realistic scenario","Compare common industry tools without coding prerequisites","Recognize common beginner mistakes and quality checks"]'
    ),
    (
      3,
      'Guided Practice Lab & Knowledge Check',
      'Prepare for your hands-on practice submission and knowledge check using voice notes and structured study guides.',
      '["Complete a structured beginner exercise","Review rubric expectations and self-check criteria","Prepare for the course assessment"]'
    )
) AS s(sort_order, title, description, objectives)
WHERE c.published = true
  AND NOT EXISTS (
    SELECT 1 FROM public.sessions existing WHERE existing.course_id = c.id
  );
