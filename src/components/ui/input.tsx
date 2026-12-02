import * as React from 'react';
import { cn } from '@/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex min-h-[44px] w-full rounded-[6px] border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E] disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
