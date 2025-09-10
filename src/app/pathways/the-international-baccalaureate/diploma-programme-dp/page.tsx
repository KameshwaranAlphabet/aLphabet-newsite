
import Image from 'next/image';
import { Award, BookCheck, BrainCircuit, Users, Scale, Settings, Languages, FlaskConical, Landmark, BarChart, PenTool, Lightbulb, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';

const dpCore = [
    {
        icon: BrainCircuit,
        title: "Theory of Knowledge (TOK)",
        description: "Students reflect on the nature of knowledge and on how we know what we claim to know.",
    },
    {
        icon: BookCheck,
        title: "The Extended Essay (EE)",
        description: "An independent, self-directed piece of research, finishing with a 4,000-word paper.",
    },
    {
        icon: Award,
        title: "Creativity, Activity, Service (CAS)",
        description: "Students complete a project related to these three concepts, fostering personal and interpersonal development.",
    }
];

const subjectGroups = [
    { icon: Languages, title: "Studies in Language & Literature" },
    { icon: PenTool, title: "Language Acquisition" },
    { icon: Users, title: "Individuals and Societies" },
    { icon: FlaskConical, title: "Sciences" },
    { icon: BarChart, title: "Mathematics" },
    { icon: Lightbulb, title: "The Arts" }
];


export default function DPPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      {/* Hero Section */}
      <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
        <Image
          src="https://picsum.photos/seed/dp-hero/1920/1080"
          alt="Graduating students celebrating their success"
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint="graduating students success"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/40 -z-10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg text-white">
            The Pinnacle of the IB Journey
          </h1>
           <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-white/90 drop-shadow-md">
            GRADES 11-12 (DP YEARS 1-2)
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 md:py-24 bg-background relative z-10">
        <div className="container mx-auto px-4 space-y-24 md:space-y-32">
          
          {/* Introduction Section */}
           <section className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">
                A Passport to the World's Leading Universities
            </h2>
            <div className="text-muted-foreground leading-relaxed space-y-4">
                <p>
                    The International Baccalaureate® (IB) Diploma Programme (DP) is a two-year educational programme primarily aimed at students aged 16-19. It provides students with an internationally accepted qualification for entry into higher education and is recognized by many universities worldwide.
                </p>
                <p>
                    The DP is designed to be an academically challenging and balanced programme of education with final examinations that prepares students for success at university and in life beyond. It has been designed to address the intellectual, social, emotional and physical well-being of students.
                </p>
            </div>
          </section>

           {/* DP Core Section */}
          <section className="text-center">
             <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-12">The DP Core</h2>
             <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {dpCore.map(item => (
                    <Card key={item.title} className="bg-card shadow-lg text-center p-8 flex flex-col items-center border-t-4 border-accent">
                        <div className="bg-accent/10 p-4 rounded-full mb-4">
                           <item.icon className="h-10 w-10 text-accent" />
                        </div>
                       <CardTitle className="text-xl font-bold text-foreground mb-3">{item.title}</CardTitle>
                       <p className="text-muted-foreground text-sm flex-grow">{item.description}</p>
                    </Card>
                ))}
             </div>
          </section>

          {/* Subject Groups & Inquiry Section */}
          <section className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                 <Image src="https://picsum.photos/seed/dp-subjects/800/600" alt="Student in a university library" fill className="object-cover" data-ai-hint="student university library" />
             </div>
             <div>
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">Six Subject Groups</h2>
                <p className="text-muted-foreground mb-8">
                    DP students must choose one course from each of the five subject groups, ensuring breadth of experience in languages, social studies, the experimental sciences and mathematics. The sixth course may be an arts course or a second from groups 1-5.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                    {subjectGroups.map(subject => (
                        <div key={subject.title} className="flex items-center gap-3">
                            <div className="bg-primary/10 p-2 rounded-full">
                               <subject.icon className="h-5 w-5 text-primary" />
                            </div>
                           <span className="font-medium text-foreground/80">{subject.title}</span>
                        </div>
                    ))}
                </div>
             </div>
          </section>

          {/* Call to Action Section */}
          <section className="bg-primary/5 rounded-2xl p-12 text-center">
            <GraduationCap className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-headline font-bold text-primary mb-4">
              Launch Your Future
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              The DP is a globally recognized qualification that opens doors to top universities and equips students with the skills they need to succeed. Discover where our graduates go.
            </p>
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-lg px-8 py-6">
              <Link href="/university-and-beyond/ib-results-and-university-placements">See University Placements</Link>
            </Button>
          </section>
        </div>
      </main>
    </div>
  );
}
