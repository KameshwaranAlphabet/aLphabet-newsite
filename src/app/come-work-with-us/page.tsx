
"use client";

import React, { useState, Suspense, lazy } from "react";
import { useInView } from "react-intersection-observer";
import { Briefcase, Users, Sparkles, Award, MapPin, ArrowRight, BookOpen, Heart, MessageSquare } from "lucide-react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

// --- Reusable Animated Element Wrapper ---
const AnimatedElement = ({ children, className = "", delay = 0, threshold = 0.1 }: { children: React.ReactNode, className?: string, delay?: number, threshold?: number }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: threshold,
  });

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-1000 ease-out ${
        inView
          ? "opacity-100 transform-none"
          : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Redesigned Job Card ---
const JobCard = ({ title, location, type }: { title: string, location: string, type: string }) => (
    <div className="bg-card p-6 rounded-xl border border-border group transition-all duration-300 hover:border-accent hover:shadow-lg hover:-translate-y-1">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center">
            <div>
                <h3 className="text-xl font-bold text-primary">{title}</h3>
                <div className="flex items-center text-muted-foreground text-sm mt-2 space-x-4">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5" /> {location}</span>
                    <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1.5" /> {type}</span>
                </div>
            </div>
            <a href="#" className="flex items-center justify-center mt-4 sm:mt-0 bg-accent text-accent-foreground font-bold py-2 px-5 rounded-lg whitespace-nowrap group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                Apply <ArrowRight className="w-5 h-5 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
            </a>
        </div>
    </div>
);


const TestimonialsCarousel = lazy(() => import('./_components/testimonials-carousel'));


export default function CareerPage() {
    const [activeTab, setActiveTab] = useState("Academics");

    const jobOpenings = {
        Academics: [
            { title: "Lead PYP Educator", location: "Palavakkam", type: "Full-time" },
            { title: "Middle School Science Teacher", location: "St. Mary's Road", type: "Full-time" },
            { title: "Early Years Facilitator", location: "Palavakkam", type: "Full-time" },
        ],
        Administration: [
            { title: "Admissions Coordinator", location: "Chennai", type: "Full-time" },
            { title: "HR & Culture Specialist", location: "Chennai", type: "Full-time" },
            { title: "School Librarian", location: "St. Mary's Road", type: "Part-time" },
            { title: "IT Support Engineer", location: "Chennai", type: "Full-time" },
        ],
        "Support Staff": [
            { title: "Campus Helper", location: "Chennai", type: "Full-time" },
            { title: "Cleaner & Maintenance Staff", location: "Palavakkam", type: "Full-time" },
        ]
    };


    return (
        <div className="-mt-[96px] min-h-screen bg-background font-body text-foreground bg-[url('https://www.transparenttextures.com/patterns/light-paper-fibers.png')]">
            
            {/* Hero Section */}
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
                 <Image
                    src="https://picsum.photos/seed/careers-hero/1920/1080"
                    alt="Create, Inspire, & Grow With Us"
                    fill
                    className="object-cover -z-10"
                    priority
                    data-ai-hint="collaborative team meeting"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent -z-10" />
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
                    <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                        Create, Inspire, & Grow With Us
                    </h1>
                     <p className="mt-4 text-lg md:text-xl max-w-3xl text-white/90 drop-shadow-md">
                        Join a vibrant community dedicated to shaping the future, one student at a time. Your journey to make a difference starts here.
                    </p>
                </div>
            </section>

             <div className="relative z-10 bg-background">
                {/* Values Section */}
                <div className="py-20 sm:py-24 bg-card">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <AnimatedElement>
                                <h2 className="text-3xl font-bold text-primary mb-4">Our Philosophy: Nurturing a Community of Learners</h2>
                                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                                    We believe that the best learning happens in an environment of mutual respect, collaboration, and continuous growth. For our staff, this means providing the tools, support, and freedom to innovate and excel.
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex items-start"><Heart className="w-6 h-6 mr-3 text-accent flex-shrink-0 mt-1" /><span><strong className="text-primary">A Supportive Culture:</strong> We foster a true sense of community where every member is valued.</span></li>
                                    <li className="flex items-start"><Sparkles className="w-6 h-6 mr-3 text-accent flex-shrink-0 mt-1" /><span><strong className="text-primary">Room for Innovation:</strong> We encourage creative teaching methods and new ideas.</span></li>
                                    <li className="flex items-start"><Briefcase className="w-6 h-6 mr-3 text-accent flex-shrink-0 mt-1" /><span><strong className="text-primary">Professional Growth:</strong> We are committed to your career journey with ongoing development opportunities.</span></li>
                                </ul>
                            </AnimatedElement>
                            <AnimatedElement delay={200} className="relative aspect-video">
                                <Image src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop" alt="Collaborative learning environment" fill className="rounded-xl shadow-2xl object-cover" />
                            </AnimatedElement>
                        </div>
                    </div>
                </div>

                {/* Job Openings Section */}
                <div className="py-20 sm:py-24">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <AnimatedElement className="text-center">
                            <h2 className="text-3xl font-bold text-primary">Current Openings</h2>
                            <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">Find where you fit in. We're looking for passionate individuals to join us.</p>
                        </AnimatedElement>
                        <AnimatedElement delay={200}>
                            <div className="mt-10 flex justify-center border-b border-border">
                                {Object.keys(jobOpenings).map(tab => (
                                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-3 font-semibold text-sm sm:text-base transition-colors duration-300 ${activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-primary'}`}>
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </AnimatedElement>
                        <div className="mt-8">
                            {Object.entries(jobOpenings).map(([department, jobs]) => (
                                activeTab === department &&
                                <div key={department} className="space-y-4">
                                    {jobs.map((job, jobIndex) => (
                                        <AnimatedElement key={job.title} delay={jobIndex * 100}>
                                            <JobCard {...job} />
                                        </AnimatedElement>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Testimonials Section */}
                <div className="bg-card py-20 sm:py-24">
                   <Suspense fallback={<Skeleton className="h-64 w-full" />}>
                        <TestimonialsCarousel />
                   </Suspense>
                </div>
            </div>
        </div>
    );
}

    
    
