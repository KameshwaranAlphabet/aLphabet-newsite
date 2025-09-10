
"use client";

import React, { Suspense, lazy } from 'react';
import HeroSection from "@/components/landing/hero-section";
import { Skeleton } from '@/components/ui/skeleton';

const WelcomeSection = lazy(() => import("@/components/landing/welcome-section"));
const IbPowerSection = lazy(() => import("@/components/landing/ib-power-section"));
const ProgramsSection = lazy(() => import("@/components/landing/programs-section"));
const CampusLifeSection = lazy(() => import("@/components/landing/campus-life-section"));
const AccreditationsSection = lazy(() => import("@/components/landing/accreditations-section"));
const TestimonialsSection = lazy(() => import("@/components/landing/testimonials-section"));
const BlogsSection = lazy(() => import("@/components/landing/blogs-section"));

const LoadingFallback = () => (
    <div className="container mx-auto px-4 py-20">
        <Skeleton className="h-48 w-full" />
    </div>
);

export default function Home() {
  return (
    <div className="-mt-[96px]">
      <HeroSection />
      <div className="relative z-10 bg-background">
        <Suspense fallback={<LoadingFallback />}>
          <WelcomeSection />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <IbPowerSection />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <ProgramsSection />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <CampusLifeSection />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
            <BlogsSection />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
            <TestimonialsSection />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
            <AccreditationsSection />
        </Suspense>
      </div>
    </div>
  );
}
