
import Image from 'next/image';
import { BookCopy, Globe, Rocket, Users, Scale, Settings, Languages, FlaskConical, Landmark, BarChart, PenTool, Award, PersonStanding, MonitorPlay } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';

const globalContexts = [
    { icon: Users, title: "Identities & Relationships" },
    { icon: Landmark, title: "Orientation in Space and Time" },
    { icon: PenTool, title: "Personal and Cultural Expression" },
    { icon: Rocket, title: "Scientific & Technical Innovation" },
    { icon: Globe, title: "Globalization & Sustainability" },
    { icon: Scale, title: "Fairness & Development" }
];

const subjectGroups = [
    { icon: Languages, title: "Language Acquisition" },
    { icon: BookCopy, title: "Language & Literature" },
    { icon: Users, title: "Individuals and Societies" },
    { icon: FlaskConical, title: "Integrated Sciences" },
    { icon: BarChart, title: "Mathematics" },
    { icon: PenTool, title: "Arts" },
    { icon: PersonStanding, title: "Physical & Health Education" },
    { icon: Settings, title: "Design" }
];

const pillars = [
    { title: "Approaches To Learning", description: "Developing skills for critical thinking, communication, and self-management." },
    { title: "Approaches To Teaching", description: "Guiding students with inquiry-based methods and real-world contexts." },
    { title: "Global Contexts", description: "Connecting learning to shared human experiences and global challenges." },
    { title: "Key & Related Concepts", description: "Building deep understanding through big, transferable ideas." }
]


export default function MYPPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      {/* Hero Section */}
      <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
        <Image
          src="https://picsum.photos/seed/myp-hero/1920/1080"
          alt="Middle school students collaborating in a modern classroom"
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint="middle school students collaborating"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/40 -z-10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg text-white">
            Connecting Learning to the Real World
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl text-white/90 drop-shadow-md">
            GRADES 6-10 (MYP YEARS 1-5)
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 md:py-24 bg-background relative z-10">
        <div className="container mx-auto px-4 space-y-24 md:space-y-32">
          
          {/* Introduction Section */}
           <section className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">
                A Framework for Life
            </h2>
            <div className="text-muted-foreground leading-relaxed space-y-4">
                <p>
                    Rooted in the IB philosophy of nurturing international-mindedness, the Middle Years Programme (MYP) challenges students from ages 11-16 to make practical connections between their studies and the real world, preparing them for success in further study and in life.
                </p>
                <p>
                   The learner profile attributes lie at the heart of the MYP and are developed through our 4 pillars: Approaches To Learning (ATLs), Approaches To Teaching, Global Contexts & Key Concepts.
                </p>
            </div>
          </section>

          {/* Pillars Section */}
          <section>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {pillars.map((pillar) => (
                      <div key={pillar.title} className="text-center p-6 bg-card rounded-lg shadow-sm border-t-4 border-primary">
                          <h3 className="text-lg font-semibold text-primary mb-2">{pillar.title}</h3>
                          <p className="text-sm text-muted-foreground">{pillar.description}</p>
                      </div>
                  ))}
              </div>
          </section>


          {/* Global Contexts Section */}
          <section className="text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-4">
              Six Global Contexts
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto mb-12">
              These contexts act as lenses through which students inquire into subject knowledge, making learning both relevant and impactful.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
              {globalContexts.map((context) => (
                <div key={context.title} className="bg-card p-6 rounded-lg shadow-lg flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:shadow-primary/20 hover:shadow-xl hover:-translate-y-2">
                    <div className="bg-primary/10 text-primary p-4 rounded-full">
                        <context.icon className="h-8 w-8" />
                    </div>
                    <h3 className="font-semibold text-center text-sm md:text-base">{context.title}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* Subject Groups & Inquiry Section */}
          <section className="grid lg:grid-cols-2 gap-12 items-center">
             <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                 <Image src="https://picsum.photos/seed/myp-subjects/800/600" alt="Student working on a complex science project" fill className="object-cover" data-ai-hint="student science project" />
             </div>
             <div>
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">Inquiry-Based Learning</h2>
                <p className="text-muted-foreground mb-8">
                    Learning is organized around eight subject groups. Every unit is framed by a Statement of Inquiry, which connects subject knowledge to the six global contexts and challenges students to think critically, debate ideas, and ask meaningful questions.
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                    {subjectGroups.map(subject => (
                        <div key={subject.title} className="flex items-center gap-3">
                            <div className="bg-accent/10 p-2 rounded-full">
                               <subject.icon className="h-5 w-5 text-accent" />
                            </div>
                           <span className="font-medium text-foreground/80">{subject.title}</span>
                        </div>
                    ))}
                </div>
             </div>
          </section>

            {/* Capstone Section */}
            <section>
                <div className="grid md:grid-cols-3 gap-8">
                    <Card className="bg-card shadow-lg text-center p-6 flex flex-col items-center">
                       <Award className="h-10 w-10 text-primary mb-4" />
                       <h3 className="text-xl font-bold text-foreground mb-2">Community Project</h3>
                       <p className="text-muted-foreground text-sm">Students collaborate to explore a need within their community and take principled action in response.</p>
                    </Card>
                    <Card className="bg-card shadow-lg text-center p-6 flex flex-col items-center">
                       <PersonStanding className="h-10 w-10 text-primary mb-4" />
                       <h3 className="text-xl font-bold text-foreground mb-2">Personal Project</h3>
                       <p className="text-muted-foreground text-sm">A significant, self-directed inquiry where Grade 10 students showcase the skills they've developed over their MYP journey.</p>
                    </Card>
                    <Card className="bg-card shadow-lg text-center p-6 flex flex-col items-center">
                       <MonitorPlay className="h-10 w-10 text-primary mb-4" />
                       <h3 className="text-xl font-bold text-foreground mb-2">e-Assessments</h3>
                       <p className="text-muted-foreground text-sm">Optional external assessments featuring on-screen exams and interactive coursework portfolios for formal certification.</p>
                    </Card>
                </div>
            </section>

          {/* Call to Action Section */}
          <section className="bg-primary/5 rounded-2xl p-12 text-center">
            <Rocket className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-headline font-bold text-primary mb-4">
              Prepare for the Final Ascent
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              The MYP builds the critical thinking and independent research skills essential for success in the academically rigorous Diploma Programme.
            </p>
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-lg px-8 py-6">
              <Link href="/pathways/the-international-baccalaureate/diploma-programme-dp">Explore the Diploma Programme</Link>
            </Button>
          </section>
        </div>
      </main>
    </div>
  );
}
