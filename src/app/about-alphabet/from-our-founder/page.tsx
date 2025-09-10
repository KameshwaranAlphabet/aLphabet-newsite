
"use client";

import React from 'react';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, MapPin, Star, Medal, Heart, BookOpen, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

const PhilosophyIcon = ({ icon: Icon }: { icon: React.ElementType }) => (
  <div className="relative inline-flex items-center justify-center w-16 h-16 mb-6">
    <div className="absolute w-full h-full bg-primary/10 rounded-full blur-lg opacity-50"></div>
    <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-background rounded-full shadow-md">
      <Icon className="w-8 h-8 text-primary" />
    </div>
  </div>
);

const PhilosophyCard = ({ icon, title, children }: { icon: React.ElementType, title: string, children: React.ReactNode }) => (
  <Card className="relative p-8 overflow-hidden text-center transition-all duration-500 bg-card border-border/50 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 group">
     <div className="absolute top-0 left-0 w-full h-full transition-all duration-500 opacity-0 group-hover:opacity-100 bg-gradient-to-tr from-primary/5 via-background to-primary/10"></div>
     <div className="relative z-10">
       <PhilosophyIcon icon={icon} />
       <CardHeader>
        <CardTitle className="text-xl font-bold text-foreground mb-3">{title}</CardTitle>
       </CardHeader>
       <CardContent>
        <p className="text-muted-foreground">{children}</p>
       </CardContent>
     </div>
  </Card>
);

const TimelineItem = ({ icon: Icon, title, children }: { icon: React.ElementType, title: string, children: React.ReactNode }) => (
    <div className="relative pl-16">
        <div className="absolute left-0 top-1 flex items-center justify-center w-12 h-12 bg-background rounded-full shadow-md">
            <div className="absolute w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center animate-pulse-slow">
              <Icon className="w-6 h-6"/>
            </div>
        </div>
        <div className="pl-4">
            <h3 className="text-xl font-bold text-foreground">{title}</h3>
            <p className="mt-1 text-muted-foreground">{children}</p>
        </div>
    </div>
);

export default function FromOurFounderPage() {
  const { ref: philosophyRef, inView: philosophyInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: journeyRef, inView: journeyInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="bg-background text-foreground">
      <section className="bg-card">
        <div className="container mx-auto px-4 pt-16 md:pt-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto md:order-last">
                <Image
                  src="https://d1fbuevzm5rgyw.cloudfront.net/about-us/Founder.png"
                  alt="Kavita Saraf, Founder of aLphabet International School"
                  fill
                  className="object-cover rounded-full shadow-2xl border-8 border-white"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/400/E2E8F0/4A5568?text=Founder'; }}
                />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-2">
                Kavita Saraf
              </h1>
              <p className="text-lg text-muted-foreground mb-4">The Founder & Head Of School of aLphabet internationaL schooL</p>
              <div className="w-24 h-1.5 bg-accent mb-6 mx-auto md:mx-0" />
              <blockquote className="text-lg text-foreground/80 leading-relaxed">
                "Our founder's vision is to create life-long learners, evident in every facet of the institution she has built with heart and an inspired mind."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-background">
          <div className="max-w-5xl mx-auto p-4 sm:p-8 md:p-12">
            <section 
              ref={philosophyRef} 
              className={`py-16 md:py-24 transition-all duration-700 ease-out ${philosophyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-headline font-extrabold text-primary">Her Guiding Philosophy</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">A trifecta of principles that form the core of her educational approach.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <PhilosophyCard icon={Heart} title="Passionate Commitment">
                        Driven by an innate enthusiasm for education and a deep love for her 'babies'—the learners of aLphabet.
                    </PhilosophyCard>
                    <PhilosophyCard icon={BookOpen} title="A Student for Life">
                        She believes every child teaches her something new, embracing continuous learning alongside her students.
                    </PhilosophyCard>
                    <PhilosophyCard icon={Search} title="Unleashing Potential">
                         Possesses an extraordinary ability to dive into the minds of children and unlock their unique capabilities.
                    </PhilosophyCard>
                </div>
            </section>

            <section 
              ref={journeyRef} 
              className={`py-16 md:py-24 transition-all duration-700 ease-out ${journeyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <div className="text-center mb-16">
                  <h2 className="text-4xl font-headline font-extrabold text-primary">The Ascent of a Visionary</h2>
                  <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Key milestones that paved the path of educational excellence.</p>
              </div>
              <div className="relative">
                <div className="absolute left-6 top-0 w-1 h-full bg-gradient-to-b from-primary/10 via-primary/5 to-primary/10 rounded-full" aria-hidden="true"></div>
                
                <div className="space-y-16">
                    <TimelineItem icon={GraduationCap} title="Foundation in Education">
                        Pursued a Major in Education and a Montessori Diploma in Kolkata, building the bedrock of her expertise.
                    </TimelineItem>
                    <TimelineItem icon={MapPin} title="A Dream in Chennai">
                        Moved to Chennai to create a personalized, international learning experience, turning her vision into reality.
                    </TimelineItem>
                    <TimelineItem icon={Star} title="34+ Years of Dedication">
                        Gained extensive experience as an elementary school teacher in a prime Chennai school, honing her craft.
                    </TimelineItem>
                    <TimelineItem icon={Medal} title="Lifetime Achievement Award">
                        Honored for "Outstanding Individual Achievement and Distinguished Services to the Nation" in New Delhi.
                    </TimelineItem>
                </div>
              </div>
            </section>
          </div>
      </div>
    </div>
  );
}
