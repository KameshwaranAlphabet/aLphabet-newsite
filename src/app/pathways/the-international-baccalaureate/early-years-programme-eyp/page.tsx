
import Image from 'next/image';
import { BrainCircuit, HeartHandshake, Mic, PencilRuler, Sparkles, ToyBrick, Paintbrush, Users, Languages, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';

const features = [
    {
        icon: Mic,
        title: "Language & Logic",
        description: "Learners experiment with sounds, stories, and songs as their language blossoms. They discover new ways to solve problems using both logic and imagination.",
        image: "https://picsum.photos/seed/eyp-lang/800/600",
        imageHint: "teacher reading to children"
    },
    {
        icon: BrainCircuit,
        title: "Creative & Critical Thinking",
        description: "Pretend play evolves into complex storytelling, while early reading, writing, and numeracy skills begin to take shape through meaningful, hands-on activities.",
        image: "https://picsum.photos/seed/eyp-creative/800/600",
        imageHint: "child building creative toy"
    },
     {
        icon: HeartHandshake,
        title: "Social & Emotional Growth",
        description: "As friendships and routines take shape, children learn to be caring, principled, and open-minded, understanding emotions and respecting differences.",
        image: "https://picsum.photos/seed/eyp-social/800/600",
        imageHint: "children playing together"
    },
    {
        icon: Star,
        title: "Confidence & Independence",
        description: "Children grow in confidence, learning to make decisions, manage routines, and express their ideas and emotions in their own unique ways.",
        image: "https://picsum.photos/seed/eyp-confidence/800/600",
        imageHint: "happy child raising hand"
    },
]

export default function EYPPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      {/* Hero Section */}
      <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
        <Image
          src="https://picsum.photos/seed/eyp-hero/1920/1080"
          alt="Children collaborating on a project in a bright classroom"
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint="children collaborating classroom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20 -z-10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg text-primary">
            Where Curiosity Takes Root
          </h1>
          <div className="mt-4 mx-auto h-1.5 w-24 bg-accent" />
          <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-white/90 drop-shadow-md">
            The Early Years Programme at aLphabet is where the joy of learning begins, nurturing a natural sense of wonder and creativity.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 md:py-24 bg-background relative z-10">
        <div className="container mx-auto px-4 space-y-24 md:space-y-32">
          
          {/* Introduction Section */}
           <section className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">
                An Inquiry-Driven Journey
            </h2>
            <p className="text-muted-foreground leading-relaxed">
                The Early Years Programme (EYP) at aLphabet is where curiosity takes root and the joy of learning begins. Children progress through carefully designed stages that nurture their natural sense of wonder, independence, and creativity. The curriculum is rich, balanced, and inquiry-driven, celebrating every child’s individuality and building the foundation for a lifelong love of learning.
            </p>
          </section>

          {/* Features Sections - Alternating Layout */}
          {features.map((feature, index) => (
            <section key={feature.title} className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className={`relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                  <Image 
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover"
                    data-ai-hint={feature.imageHint}
                  />
              </div>
              <div>
                <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-headline font-semibold text-primary">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </section>
          ))}
          

            {/* The Power of Play Section */}
            <section className="text-center">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">The Power of Play</h2>
                 <p className="text-muted-foreground leading-relaxed max-w-4xl mx-auto mb-12">
                    Children choose from diverse activities, from dramatic play and block building to outdoor exploration and specialist-led experiences in arts and science. This hands-on approach deepens their understanding and broadens their horizons.
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                    <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group col-span-2">
                        <Image src="https://picsum.photos/seed/eyp-play-1/800/400" alt="Children engaged in outdoor learning" fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint="children outdoor learning" />
                    </div>
                    <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group">
                        <Image src="https://picsum.photos/seed/eyp-play-2/400/400" alt="Child building with colorful blocks" fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint="child building blocks" />
                    </div>
                    <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group">
                        <Image src="https://picsum.photos/seed/eyp-play-3/400/400" alt="Children painting together" fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint="children painting together" />
                    </div>
                </div>
            </section>


          {/* Call to Action Section */}
          <section className="bg-primary/5 rounded-2xl p-12 text-center">
            <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-headline font-bold text-primary mb-4">
              Celebrating Every Child's Journey
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              By recognizing their strengths and supporting their interests, we build the confidence and resilience that will guide them through the Primary Years Programme and beyond.
            </p>
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-lg px-8 py-6">
              <Link href="/pathways/the-international-baccalaureate/primary-years-programme-pyp">Explore the PYP</Link>
            </Button>
          </section>
        </div>
      </main>
    </div>
  );
}
