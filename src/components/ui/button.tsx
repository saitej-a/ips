import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[6px] text-sm font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-140 ease-[cubic-bezier(0.2,0,0,1)] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B2D42] focus-visible:ring-offset-2 dark:focus-visible:ring-[#F8F32B] dark:focus-visible:ring-offset-[#1C1E2E] cursor-pointer select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-accent text-on-accent border-[1.5px] border-[#000000] dark:border-accent hover:bg-accent-hover hover:-translate-y-px hover:shadow-[3px_3px_0px_#000000] dark:hover:shadow-[3px_3px_0px_#ffffff] active:translate-y-0 active:shadow-none',
        secondary:
          'bg-secondary-accent text-on-secondary border-[1.5px] border-border-strong hover:-translate-y-px hover:shadow-[3px_3px_0px_var(--border-strong)] active:translate-y-0 active:shadow-none',
        outline:
          'bg-surface text-ink-primary border border-border-strong hover:bg-muted-surface hover:-translate-y-px hover:shadow-[3px_3px_0px_var(--border-strong)] active:translate-y-0 active:shadow-none',
        ghost:
          'bg-transparent text-ink-secondary hover:bg-muted-surface hover:text-ink-primary',
      },
      size: {
        default: 'min-h-[44px] px-5 py-2.5',
        sm: 'min-h-[44px] px-3.5 py-2 text-xs',
        lg: 'min-h-[48px] px-6 py-3 text-base',
        icon: 'min-h-[44px] min-w-[44px] p-2.5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
