-- Phase 1: Add approval-workflow statuses to enrollment_status enum
ALTER TYPE public.enrollment_status ADD VALUE IF NOT EXISTS 'pending';
ALTER TYPE public.enrollment_status ADD VALUE IF NOT EXISTS 'rejected';
