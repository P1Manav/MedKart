// src/app/not-found.tsx
import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white border border-stone-200 rounded-xl p-8 text-center">
        <div className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#fcf8db] text-[#7b6905] border border-[#B69D0C]/50 mb-4 tabular-nums">
          404
        </div>

        <h1 className="text-3xl font-semibold text-stone-900 tracking-tight">
          Page Not Found
        </h1>

        <p className="mt-3 text-base text-stone-600 leading-relaxed">
          The requested page or prescription order could not be found. It may have been moved, completed, or the link may be invalid.
        </p>

        <div className="mt-4 p-3 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-500 space-y-1">
          <p>পৃষ্ঠাটি পাওয়া যায়নি • এই পাতা বা অর্ডারটি খুঁজে পাওয়া যাচ্ছে না।</p>
          <p>पृष्ठ नहीं मिला • यह पृष्ठ या ऑर्डर मौजूद नहीं है।</p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium text-base text-white bg-[#190042] hover:bg-[#26055f] active:bg-[#10002b] border border-[#190042] transition-colors duration-150"
          >
            Return to Home
          </Link>

          <Link
            href="/customer/order/new"
            className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium text-base text-stone-900 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors duration-150"
          >
            New Order
          </Link>
        </div>
      </div>
    </div>
  );
}
