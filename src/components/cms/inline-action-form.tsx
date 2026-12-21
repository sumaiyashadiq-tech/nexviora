'use client';

import { useActionState } from 'react';
import type { CmsActionState } from '@/features/cms/actions';
import { Button, type ButtonSize, type ButtonVariant } from '@/components/ui/button';

export function InlineActionForm({
  action,
  fields,
  label,
  ariaLabel,
  variant = 'outline',
  size = 'sm',
  disabled = false,
}: {
  action: (formData: FormData) => Promise<CmsActionState>;
  fields: Record<string, string>;
  label: React.ReactNode;
  ariaLabel?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: CmsActionState, fd: FormData) => action(fd),
    {},
  );

  return (
    <div className="inline-flex flex-col items-end gap-1">
      <form action={formAction}>
        {Object.entries(fields).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
        <Button
          type="submit"
          variant={variant}
          size={size}
          disabled={disabled || pending}
          aria-label={ariaLabel}
        >
          {label}
        </Button>
      </form>
      {state.error && (
        <span role="alert" className="text-[11px] font-medium text-[var(--danger)]">
          {state.error}
        </span>
      )}
    </div>
  );
}
