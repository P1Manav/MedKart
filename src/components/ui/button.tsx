// src/components/ui/button.tsx
import React, { forwardRef } from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'danger' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'xl';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'default', isLoading = false, disabled, children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none rounded-lg cursor-pointer';

    const variants = {
      primary:
        'bg-[#190042] text-white hover:bg-[#26055f] active:bg-[#10002b] border border-[#190042] focus-visible:ring-[#B69D0C]',
      secondary:
        'bg-stone-100 text-stone-900 border border-stone-200 hover:bg-stone-200/80 active:bg-stone-200 focus-visible:ring-[#190042]',
      gold:
        'bg-[#B69D0C] text-[#190042] hover:bg-[#9c8609] active:bg-[#7b6905] border border-[#9c8609]/60 focus-visible:ring-[#190042]',
      outline:
        'border border-stone-300 bg-white text-stone-900 hover:bg-stone-50 active:bg-stone-100 focus-visible:ring-[#B69D0C]',
      danger:
        'bg-[#b91c1c] text-white hover:bg-[#991b1b] active:bg-[#7f1d1d] border border-[#b91c1c] focus-visible:ring-[#b91c1c]',
      ghost:
        'text-stone-800 hover:bg-stone-100 hover:text-stone-950 focus-visible:ring-[#B69D0C]',
    };

    const sizes = {
      sm: 'h-10 px-3.5 text-sm min-h-[40px]',
      default: 'h-12 px-5 text-base min-h-[48px]', // 48px tap target
      lg: 'h-14 px-6 text-lg min-h-[56px]',
      xl: 'h-16 px-8 text-lg min-h-[64px] font-semibold', // for large Reorder button
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin -ml-1 mr-2 h-5 w-5 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Loading...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
