
"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Globe, Heart, Target, Cloud, Quote, BookOpen, Lightbulb } from 'lucide-react';
import { CommunityVoicesCarousel } from './_components/community-voices';
import Link from 'next/link';
import React from 'react';

const values = [
    {
        title: "Empathy",
        description: "We foster a compassionate community where individuals respect and understand diverse perspectives, leading with kindness and care.",
        icon: <Heart className="h-10 w-10 text-yellow-500" />,
        color: "yellow"
    },
    {
        title: "Resilience",
        description: "We empower students to embrace challenges with courage, persevere through setbacks, and adapt to change with a positive mindset.",
        icon: <Cloud className="h-10 w-10 text-yellow-500" />,
        color: "yellow"
    },
     {
        title: "Global Mindedness",
        description: "We celebrate cultural diversity and encourage our students to engage with global issues, preparing them to be responsible world citizens.",
        icon: <Globe className="h-10 w-10 text-yellow-500" />,
        color: "yellow"
    },
];

const timelineData = [
  {
    title: "MISSION",
    icon: <Target className="h-12 w-12 text-red-500" />,
    color: "red",
    content: (
        <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-4">
            <li>aLphabet endeavours to create a stimulating environment to foster passion amongst lifelong inquirers and broaden their awareness of the global community.</li>
            <li>The student-centric approach to learning, along with rigorous assessments, strives to gauge the holistic development of curious minds.</li>
            <li>Learners are empowered to act responsibly, embrace diverse cultures and contribute meaningfully to a united, sustainable world.</li>
        </ul>
    )
  },
  {
    title: "VISION",
    icon: <Lightbulb className="h-12 w-12 text-cyan-500" />,
    color: "cyan",
    content: "aLphabet’s vision is to provide a stimulating learning environment for children and develop a sense of “yearning for learning” amongst young minds by nurturing the uniqueness of each child. We achieve this in myriad ways right from our classroom environment to our pedagogy which is upgraded regularly. We aim at imparting aholistic education, fostering every child in becoming a confident, independent and a self-esteemed individual."
  },
  {
    title: "VALUES",
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 17.25h16.5M1 12H23" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75L12 3l7.5 3.75M4.5 17.25L12 21l7.5-3.75" />
            <line x1="12" y1="3" x2="12" y2="21" />
            <path stroke="none" d="M12 4.5l7.5 7.5-7.5 7.5M4.5 12h15" fill="hsl(var(--primary))"/>
            <g transform="scale(0.8) translate(2.5, 2.5)">
                <path d="M7.5 6.75l-5.25-2.625L1 6.75M16.5 6.75l5.25-2.625L23 6.75" strokeWidth={1}/>
                <path d="M4.5 17.25h-3L1 15M19.5 17.25h3L23 15" strokeWidth={1}/>
            </g>
        </svg>
    ),
    color: "yellow",
    content: (
        <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-4">
            {values.map(v => <li key={v.title}><span className="font-semibold text-foreground">{v.title}:</span> {v.description}</li>)}
        </ul>
    )
  }
];


export default function GuidingStatementsPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      {/* Hero Section */}
      <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
        <Image
          src="https://picsum.photos/seed/guiding-statements-hero/1920/1080"
          alt="Guiding Statements"
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint="inspirational abstract"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent -z-10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg max-w-3xl">
                Our Vision & Mission
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl text-white/90 drop-shadow-md">
                To be a leading educational institution that inspires students to become compassionate, lifelong learners and responsible global citizens.
            </p>
        </div>
      </section>

      {/* Main Content */}
       <div className="relative z-10 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="max-w-4xl mx-auto space-y-24">
                
                {/* Community and IB Values Section */}
                <section className="text-center">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Rooted in the values of the IB, our vision and mission reflect our commitment to empowering students to discover their purpose, embrace diversity, lead with integrity and play a pivotal role in helping to create a better world. This is done as a community - with the leadership team, faculty, students and the parents working hand in hand in an open environment, promoting international-mindedness.
                    </p>
                </section>

                 {/* Vision, Mission, Values Timeline */}
                <section>
                    <div className="flex flex-col md:flex-row justify-center items-start md:items-stretch gap-8">
                      {timelineData.map((item, index) => (
                        <div key={index} className="flex-1 w-full">
                          <Card className="bg-card shadow-lg h-full border-t-4" style={{ borderColor: `hsl(var(--${item.color}-timeline))`}}>
                            <CardContent className="p-6 text-center">
                              <div className="inline-flex p-4 bg-muted rounded-full mb-4">
                                  {item.icon}
                              </div>
                              <h3 className="text-xl font-bold tracking-wider uppercase text-foreground mb-4">{item.title}</h3>
                              <div className="text-sm text-muted-foreground text-left leading-relaxed">
                                {item.content}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      ))}
                    </div>
                </section>

                 {/* IB Mission Statement Section */}
                <section className="bg-card rounded-xl shadow-lg p-8 md:p-12">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex justify-center mb-8">
                            <BookOpen className="h-12 w-12 text-accent" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-headline font-bold text-primary text-center mb-6">
                            IB Mission Statement
                        </h2>
                        <div className="text-muted-foreground text-center space-y-4">
                            <p>The International Baccalaureate® aims to develop inquiring, knowledgeable and caring young people who help to create a better and more peaceful world through intercultural understanding and respect.</p>
                            <p>To this end the organization works with schools, governments and international organizations to develop challenging programs of international education and rigorous assessment.</p>
                            <p>These programs encourage students across the world to become active, compassionate and lifelong learners who understand that other people, with their differences, can also be right.</p>
                        </div>
                    </div>
                </section>
            </div>
          </div>
       </div>
       <style jsx>{`
            :root {
                --red-timeline: 0 84% 60%;
                --cyan-timeline: 180 84% 60%;
                --yellow-timeline: 38 92% 50%;
            }
            .dark {
                 --red-timeline: 0 74% 50%;
                --cyan-timeline: 180 74% 50%;
                --yellow-timeline: 38 82% 40%;
            }
       `}</style>
    </div>
  );
}
