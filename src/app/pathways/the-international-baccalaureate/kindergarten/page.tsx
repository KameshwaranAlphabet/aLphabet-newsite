"use client";

import Image from 'next/image';
import { Sparkles, ToyBrick, Paintbrush, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';
import { motion } from 'framer-motion';

const features = [
    {   
        icon: null,
        image: "https://picsum.photos/seed/inquiry/200",
        imageHint: "child exploring magnifying glass",
        title: "Play-Based Inquiry",
        description: "Children engage with stories, music, movement, and hands-on experiences that invite them to ask questions, make choices, and express their ideas."
    },
    {
        icon: Paintbrush,
        image: "https://picsum.photos/seed/expression/200",
        imageHint: "children painting rainbow",
        title: "Creative Expression",
        description: "Weekly activities are designed to help them develop early skills like reading and independence through creative and sensory exploration."
    },
    {
        icon: Users,
        image: "https://picsum.photos/seed/partnership/200",
        imageHint: "parent child reading",
        title: "Parent Partnership",
        description: "Parents are active partners in this stage, supporting little learners as they develop confidence, communication skills, and a sense of belonging."
    }
]

const galleryImages = [
    { src: "https://picsum.photos/seed/kinder-1/600/400", alt: "Child playing with blocks", hint: "child playing blocks" },
    { src: "https://picsum.photos/seed/kinder-2/600/400", alt: "Children listening to a story", hint: "children story time" },
    { src: "https://picsum.photos/seed/kinder-3/600/400", alt: "Child painting a picture", hint: "child painting" },
    { src: "https://picsum.photos/seed/kinder-4/600/400", alt: "Children playing in a garden", hint: "children garden" },
]

const title = "KINDERGARDEN";
const titleVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 12,
      stiffness: 200,
    },
  },
};

export default function KindergartenPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
       <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
        <Image
            src="https://picsum.photos/seed/kindergarten-hero/1920/1080"
            alt="Happy children in a vibrant kindergarten classroom"
            fill
            className="object-bottom object-cover -z-10"
            priority
            data-ai-hint="happy kindergarten classroom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent -z-10" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
          <div className="flex items-center gap-4">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
               className="w-1.5 h-16 md:h-20 bg-accent"
             ></motion.div>
             <motion.h1 
                variants={titleVariants}
                initial="hidden"
                animate="visible"
                className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight"
                aria-label={title}
             >
                {title.split('').map((char, index) => (
                    <motion.span key={`${char}-${index}`} variants={letterVariants} className="inline-block">
                        {char}
                    </motion.span>
                ))}
            </motion.h1>
          </div>
        </div>
      </section>

      <div className="relative z-10 bg-background">
        <main className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            {/* Introduction Section */}
            <section className="max-w-5xl mx-auto mb-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
                        <Image 
                          src="https://picsum.photos/seed/kinder-intro/600/800"
                          alt="Caring teacher with a young student"
                          fill
                          className="object-cover"
                          data-ai-hint="teacher helping student"
                        />
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">
                          Nurturing the Inquisitive Mind
                      </h2>
                      <div className="text-muted-foreground space-y-4">
                          <p>
                              Kindergarten at aLphabet begins with our Mom & Me and Toddler programs, where the foundations of the IB journey are gently and joyfully laid. These early years are about sparking curiosity and nurturing independence through play, exploration, and inquiry.
                          </p>
                          <p>
                              Guided by caring teachers in safe, stimulating spaces, our youngest students begin to embody the IB Learner Profile—becoming inquirers, communicators, and caring individuals—while building the social, emotional, language, and motor skills that form the bedrock for lifelong learning.
                          </p>
                      </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="mb-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} className="text-center p-8 bg-card shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1">
                          <div className="flex justify-center mb-6">
                              <div className="relative h-32 w-32 rounded-full overflow-hidden shadow-md border-4 border-white">
                                  <Image 
                                      src={feature.image} 
                                      alt={feature.title}
                                      fill
                                      className="object-cover"
                                      data-ai-hint={feature.imageHint}
                                  />
                              </div>
                          </div>
                          <div className="flex items-center justify-center gap-2">
                            {feature.icon && <feature.icon className="h-6 w-6 text-primary" />}
                            <CardTitle className="text-xl font-bold text-foreground mb-3">{feature.title}</CardTitle>
                          </div>
                          <p className="text-muted-foreground text-sm">{feature.description}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Gallery Section */}
            <section className="text-center mb-20">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-12">
                      A Glimpse into Our World
                  </h2>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      {galleryImages.map((image, index) => (
                          <div key={index} className="relative h-64 rounded-xl overflow-hidden shadow-lg group">
                              <Image src={image.src} alt={image.alt} fill className="object-cover transition-transform duration-300 group-hover:scale-110" data-ai-hint={image.hint} />
                          </div>
                      ))}
                  </div>
              </section>
            
            {/* Call to Action Section */}
            <section className="bg-primary/5 rounded-2xl p-12 text-center">
              <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-3xl font-headline font-bold text-primary mb-4">
                Explore the Beginning of a Beautiful Journey
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Discover how our Kindergarten program can ignite your child's love for learning.
              </p>
              <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/enrollment/visit-us">Schedule a Visit</Link>
              </Button>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
