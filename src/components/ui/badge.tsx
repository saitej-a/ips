import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 font-mono text-xs font-semibold tracking-[0.04em] uppercase transition-colors',
  {
    variants: {
      variant: {
        default: 'border-border-subtle bg-muted-surface text-ink-secondary',
        accent:
          'border-[#000000] bg-accent text-on-accent dark:border-accent',
        indigo:
          'border-[#2B2D42] bg-[#2B2D42] text-white dark:border-border-subtle',
        success:
          'border-status-success/30 bg-status-success/10 text-status-success',
        outline: 'border-border-strong bg-transparent text-ink-primary',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
