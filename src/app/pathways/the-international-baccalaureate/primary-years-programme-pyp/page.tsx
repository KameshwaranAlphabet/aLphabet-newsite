
import Image from 'next/image';
import { BookOpen, Globe, Heart, MonitorSmartphone, Users, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';

const pypFeatures = [
    {
        icon: Globe,
        title: "Transdisciplinary Learning",
        description: "Each Unit of Inquiry blends subjects seamlessly, inviting children to investigate interconnected ideas that link learning to real-world contexts.",
        image: "https://picsum.photos/seed/pyp-trans/800/600",
        imageHint: "students collaborating map"
    },
    {
        icon: Users,
        title: "Language & Culture",
        description: "Students choose between Hindi, Tamil and French, building fluency and nurturing intercultural awareness throughout their PYP journey.",
        image: "https://picsum.photos/seed/pyp-lang/800/600",
        imageHint: "students learning language"
    },
    {
        icon: MonitorSmartphone,
        title: "Digital Citizenship",
        description: "Using apps like Canva and Keynote, students learn to research responsibly and use technology safely, ethically, and effectively.",
        image: "https://picsum.photos/seed/pyp-tech/800/600",
        imageHint: "student using tablet"
    },
    {
        icon: Heart,
        title: "Learning into Action",
        description: "Community service is embedded in learning, empowering students to turn their inquiries into meaningful, age-appropriate action.",
        image: "https://picsum.photos/seed/pyp-service/800/600",
        imageHint: "students planting tree"
    }
]

export default function PYPPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      {/* Hero Section */}
      <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
        <Image
          src="https://picsum.photos/seed/pyp-hero/1920/1080"
          alt="A group of diverse students working together on a school project"
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint="diverse students collaborating"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/40 -z-10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg text-white">
            Where Knowledge Sparks Action
          </h1>
           <p className="mt-4 text-lg md:text-xl max-w-3xl text-white/90 drop-shadow-md">
            PYP YEARS 1 - 5 (GRADES 1-5)
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 md:py-24 bg-background relative z-10">
        <div className="container mx-auto px-4 space-y-24 md:space-y-32">
          
          {/* Introduction Section */}
           <section className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">
                A Journey of Collaborative Discovery
            </h2>
            <div className="text-muted-foreground leading-relaxed space-y-4">
                <p>
                    At aLphabet, the PYP comes alive through a careful balance of academic rigor, creativity, and social-emotional growth. Our classrooms are dynamic spaces where children’s questions spark investigations, where play and inquiry merge, and where teachers act as co-collaborators in the learning process.
                </p>
                <p>
                    The curriculum is designed to integrate and enhance literacy, numeracy, science, social studies, arts, language development, physical education and extra-curricular activities. Through this framework, learning extends far beyond memorizing facts.
                </p>
            </div>
          </section>

          {/* Features Grid */}
          <section>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {pypFeatures.map((feature) => (
                    <div key={feature.title} className="relative bg-card rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group">
                         <Image 
                            src={feature.image}
                            alt={feature.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            data-ai-hint={feature.imageHint}
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
                         <div className="relative p-8 text-white flex flex-col items-start h-full justify-end">
                            <div className="bg-primary/20 backdrop-blur-sm p-3 rounded-full mb-4 border border-primary/30">
                                <feature.icon className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-2xl font-headline font-semibold mb-2 drop-shadow-md">{feature.title}</h3>
                            <p className="text-white/80 leading-relaxed drop-shadow-sm">{feature.description}</p>
                         </div>
                    </div>
                ))}
             </div>
          </section>
          
            {/* PYP Exhibition Section */}
            <section className="bg-card rounded-2xl shadow-lg overflow-hidden">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="p-8 md:p-12">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="bg-accent/10 p-3 rounded-full">
                                <GraduationCap className="h-8 w-8 text-accent" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-headline font-semibold text-accent">The PYP Exhibition</h3>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                            The PYP Journey culminates in the Grade 5 PYP Exhibition, where students select a United Nations Sustainable Development Goal that inspires them, and design an in-depth project around it. Drawing on everything they have learned through their PYP years, they research, collaborate, and take action - showcasing not only their knowledge, but their capacity to be creative, compassionate problem-solvers for real-world challenges.
                        </p>
                    </div>
                     <div className="relative h-64 md:h-full min-h-[300px]">
                        <Image 
                            src="https://picsum.photos/seed/pyp-exhibit/800/600"
                            alt="Student presenting at PYP Exhibition"
                            fill
                            className="object-cover"
                            data-ai-hint="student presenting project"
                        />
                    </div>
                </div>
            </section>

          {/* Call to Action Section */}
          <section className="bg-primary/5 rounded-2xl p-12 text-center">
            <BookOpen className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-headline font-bold text-primary mb-4">
              Ready for the Next Chapter?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              The skills and mindset developed in the PYP provide the perfect foundation for the intellectual challenges and personal growth of the Middle Years Programme.
            </p>
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-lg px-8 py-6">
              <Link href="/pathways/the-international-baccalaureate/middle-years-programme-myp">Explore the MYP</Link>
            </Button>
          </section>
        </div>
      </main>
    </div>
  );
}
