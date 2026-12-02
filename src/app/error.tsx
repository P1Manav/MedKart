// src/app/error.tsx
'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { logger } from '@/lib/logger';

interface ErrorProps {
  error: Error & { digest?: string };
  reset?: () => void;
  retry?: () => void;
}

export default function ErrorBoundary({ error, reset, retry }: ErrorProps) {
  useEffect(() => {
    // Redacting logger ensures no sensitive tokens/PII in logs
    logger.error('[App Error Boundary caught]:', error);
  }, [error]);

  const handleRetry = () => {
    if (typeof retry === 'function') {
      retry();
    } else if (typeof reset === 'function') {
      reset();
    } else {
      window.location.reload();
    }
  };

  // Safe i18n lookup with graceful fallback
  let t: (key: string) => string;
  try {
    const intl = useTranslations('error');
    t = (k: string) => intl(k);
  } catch {
    t = (k: string) => {
      const fallbacks: Record<string, string> = {
        title: 'Something Went Wrong',
        description: 'An unexpected error occurred while loading this page. Our team has been alerted.',
        retry: 'Try Again',
        home: 'Return to Home',
        support: 'If this problem persists, please contact MedKart Support.',
      };
      return fallbacks[k] || k;
    };
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white border border-stone-200 rounded-xl p-8 text-center">
        {/* Warning Icon */}
        <div className="w-12 h-12 mx-auto mb-5 flex items-center justify-center rounded-lg bg-[#fcf8db] border border-[#B69D0C]/50 text-[#7b6905]">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        <h1 className="text-2xl font-semibold text-stone-900 tracking-tight">
          {t('title')}
        </h1>

        <p className="mt-3 text-base text-stone-600 leading-relaxed">
          {t('description')}
        </p>

        {error.digest && (
          <p className="mt-2 text-xs font-mono text-stone-500 tabular-nums">
            Reference ID: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={handleRetry}
            className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-lg font-medium text-base text-white bg-[#190042] hover:bg-[#26055f] active:bg-[#10002b] border border-[#190042] focus:outline-none focus:ring-2 focus:ring-[#B69D0C] focus:ring-offset-2 transition-colors duration-150 cursor-pointer"
          >
            {t('retry')}
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium text-base text-stone-900 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors duration-150"
          >
            {t('home')}
          </Link>
        </div>

        <p className="mt-6 text-xs text-stone-500">
          {t('support')}
        </p>
      </div>
    </div>
  );
}
