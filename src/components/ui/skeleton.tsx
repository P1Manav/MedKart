// src/components/ui/skeleton.tsx
import React from 'react';

export const Skeleton: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  ...props
}) => {
  return (
    <div
      className={`rounded-md bg-stone-200/60 ${className}`}
      {...props}
    />
  );
};

