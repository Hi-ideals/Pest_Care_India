import { forwardRef } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/cn.js';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-brand-blue text-white shadow-sm hover:bg-brand-blue-dark hover:shadow',
        primary: 'bg-brand-orange text-white shadow-sm hover:bg-brand-red hover:shadow',
        outline: 'border border-slate-300 bg-white text-slate-700 hover:border-brand-blue hover:text-brand-blue',
        destructive: 'bg-red-600 text-white shadow-sm hover:bg-red-700',
        ghost: 'text-slate-500 hover:bg-slate-100 hover:text-slate-700',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);

export const Button = forwardRef(function Button(
  { className, variant, size, as: Comp = 'button', ...props },
  ref
) {
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
});
