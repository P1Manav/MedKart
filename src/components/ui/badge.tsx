// src/components/ui/badge.tsx
import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'otc' | 'h' | 'h1' | 'blocked' | 'success' | 'caution' | 'neutral' | 'gold';
}

export const Badge: React.FC<BadgeProps> = ({
  className = '',
  variant = 'default',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border select-none tabular-nums';

  const variants = {
    default: 'bg-stone-100 text-stone-800 border-stone-200',
    otc: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    h: 'bg-stone-100 text-[#190042] border-stone-300 font-semibold',
    h1: 'bg-[#fcf8db] text-[#7b6905] border-[#B69D0C]/50 font-semibold',
    gold: 'bg-[#fcf8db] text-[#7b6905] border-[#B69D0C]/60 font-medium',
    blocked: 'bg-red-50 text-red-800 border-red-200 line-through decoration-red-400',
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    caution: 'bg-amber-50 text-amber-800 border-amber-200',
    neutral: 'bg-stone-100 text-stone-700 border-stone-200',
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
};
