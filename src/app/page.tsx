// src/app/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function RootHomePage() {
  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 space-y-12">
      {/* Hero Section */}
      <div className="space-y-5 max-w-3xl">
        <p className="text-sm font-medium text-stone-500 tabular-nums">
          Kolkata & Howrah network · 46 stores and central warehouse
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold text-stone-900 tracking-[-0.025em] leading-[1.08]">
          Safe monthly prescription reorders with licensed pharmacist checks
        </h1>
        <p className="text-base sm:text-lg text-stone-600 max-w-2xl leading-relaxed">
          Reorder chronic prescriptions in about a minute. Every prescription is reviewed by a registered pharmacist before same-day dispatch from your nearest stocked store.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link href="/customer/home">
            <Button variant="gold" size="xl" className="gap-2">
              Reorder My Medicines
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="xl">
              Login with Phone OTP
            </Button>
          </Link>
        </div>
      </div>

      {/* Role Showcase for Reviewer */}
      <div className="space-y-4">
        <h2 className="text-sm font-medium text-stone-500">
          Reviewer portals
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Customer */}
          <Card className="hover:border-stone-400 flex flex-col justify-between">
            <CardHeader className="p-0 pb-3">
              <Badge variant="default" className="w-fit mb-2">Customer</Badge>
              <CardTitle className="text-base font-semibold text-stone-900">
                Customer & Caregiver
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 text-sm text-stone-600 space-y-4 flex-1 flex flex-col justify-between">
              <p>
                Debasish Ghosh reordering Metformin for his mother. 1-minute reorder, prescription upload, and tracking.
              </p>
              <Link href="/customer/home" className="block">
                <Button size="sm" variant="secondary" className="w-full justify-between">
                  Customer Portal
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Pharmacist */}
          <Card className="hover:border-stone-400 flex flex-col justify-between">
            <CardHeader className="p-0 pb-3">
              <Badge variant="gold" className="w-fit mb-2">Pharmacist</Badge>
              <CardTitle className="text-base font-semibold text-stone-900">
                Verification Queue
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 text-sm text-stone-600 space-y-4 flex-1 flex flex-col justify-between">
              <p>
                Sunita Banerjee (Reg. WB-PHARM-2024-4102). Side-by-side prescription viewer, AI draft items, and approval actions.
              </p>
              <Link href="/pharmacist/queue" className="block">
                <Button size="sm" variant="gold" className="w-full justify-between">
                  Verification Desk
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Store Staff */}
          <Card className="hover:border-stone-400 flex flex-col justify-between">
            <CardHeader className="p-0 pb-3">
              <Badge variant="otc" className="w-fit mb-2">Store Staff</Badge>
              <CardTitle className="text-base font-semibold text-stone-900">
                Store Fulfillment Desk
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 text-sm text-stone-600 space-y-4 flex-1 flex flex-col justify-between">
              <p>
                Salt Lake store. Pick list, invoice generation, pack lock (assertDispatchable gate), and courier handover.
              </p>
              <Link href="/store/orders" className="block">
                <Button size="sm" variant="secondary" className="w-full justify-between">
                  Store Packing
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Ops & Admin */}
          <Card className="hover:border-stone-400 flex flex-col justify-between">
            <CardHeader className="p-0 pb-3">
              <Badge variant="h1" className="w-fit mb-2">Central Ops</Badge>
              <CardTitle className="text-base font-semibold text-stone-900">
                Operations Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 text-sm text-stone-600 space-y-4 flex-1 flex flex-col justify-between">
              <p>
                Multi-store network oversight, verification SLAs, CSV inventory import, and refill reminder runs.
              </p>
              <Link href="/ops/dashboard" className="block">
                <Button size="sm" variant="secondary" className="w-full justify-between">
                  Ops Dashboard
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Domain Safety Highlights */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-semibold text-stone-900">Core architecture & safety safeguards</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-stone-600">
          <div className="space-y-1">
            <span className="font-medium text-stone-900 block">Deterministic gating</span>
            <p>
              AI only produces a tentative draft. A registered pharmacist checks every prescription, and database triggers guarantee zero Schedule X online sales.
            </p>
          </div>
          <div className="space-y-1">
            <span className="font-medium text-stone-900 block">DPDP Act 2023 compliant</span>
            <p>
              Prescriptions are encrypted at rest with AES-256-GCM and served through authorized routes with an append-only access log.
            </p>
          </div>
          <div className="space-y-1">
            <span className="font-medium text-stone-900 block">Nearest store routing</span>
            <p>
              Haversine distance routing against live store inventory across Salt Lake, Behala, and Howrah Maidan with stockout fallback.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
