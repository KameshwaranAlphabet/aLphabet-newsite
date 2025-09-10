
import CampusesSection from "./_components/campus-switcher";
import Link from "next/link";
import React from 'react';
import Image from "next/image";

export default function CampusesPage() {
    return (
        <div className="-mt-[96px]">
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
                <Image
                    src="https://picsum.photos/seed/campuses-hero/1920/1080"
                    alt="Our Campuses"
                    fill
                    className="object-cover -z-10"
                    priority
                    data-ai-hint="school campus"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent -z-10" />
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
                     <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">Our Campuses</h1>
                </div>
            </section>
             <div className="relative z-10 bg-background">
                <CampusesSection />
            </div>
        </div>
    );
}
