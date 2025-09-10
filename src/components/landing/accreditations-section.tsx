
"use client";

import React from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Image from "next/image";
import AnimateOnScroll from '../ui/animate-on-scroll';

const accreditations = [
    { name: "IB", description: "International Baccalaureate World School", logo: "/logos/ib-logo.svg" },
    { name: "MSA", description: "Middle States Association of Colleges and Schools", logo: "/logos/msa-logo.svg" },
    { name: "College Board", description: "Advanced Placement (AP) and SAT program provider", logo: "/logos/college-board-logo.svg" },
    { name: "TAISI", description: "The Association of International Schools of India", logo: "/logos/taisi-logo.svg" },
    { name: "UCAS", description: "Universities and Colleges Admissions Service (UK)", logo: "/logos/ucas-logo.svg" },
    { name: "NACAC", description: "National Association for College Admission Counseling", logo: "/logos/nacac-logo.svg" },
];

const duplicatedLogos = [...accreditations, ...accreditations, ...accreditations];

export default function AccreditationsSection() {
    return (
        <section className="py-20 md:py-28 bg-background w-full overflow-hidden">
            <div className="container mx-auto text-center px-4">
                <AnimateOnScroll>
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">Our Accreditations</h2>
                     <div className="mt-4 h-1.5 w-32 bg-accent mx-auto" />
                </AnimateOnScroll>
                
                <AnimateOnScroll delay={150}>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto mt-6 mb-16">
                        We are proud to be recognized by these leading organizations, a testament to our commitment to quality and excellence.
                    </p>
                </AnimateOnScroll>

                <AnimateOnScroll delay={300}>
                   <TooltipProvider>
                    <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)] max-w-6xl mx-auto">
                        <div className="flex items-center justify-center md:justify-start [&_img]:max-w-none animate-scroll hover:[animation-play-state:paused]">
                            {duplicatedLogos.map((acc, index) => (
                                <div key={index} className="mx-10 flex-shrink-0">
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <div className="relative h-20 w-40 grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
                                                <Image src={acc.logo} alt={acc.name} fill className="object-contain" />
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>{acc.description}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                            ))}
                        </div>
                    </div>
                   </TooltipProvider>
                </AnimateOnScroll>
            </div>
        </section>
    );
}
