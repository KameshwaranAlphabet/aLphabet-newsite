
import Image from 'next/image';
import { Waves, Puzzle, BookOpen } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default function StMarysRoadPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      <div className="relative min-h-[calc(100vh)] w-full overflow-hidden">
        <div className="absolute inset-0">
             <Image
                src="https://picsum.photos/seed/campus-hero/1200/1000"
                alt="Happy children learning at aLphabet campus"
                fill
                className="object-cover"
                data-ai-hint="happy children learning"
            />
             <div className="absolute inset-0 bg-primary/20"></div>
        </div>
        <div 
            className="relative h-[calc(100vh)] bg-background/90 backdrop-blur-sm p-8 md:p-12 lg:p-16 flex flex-col justify-center"
            style={{ clipPath: 'url(#wave)' }}
        >
            <div className="max-w-md md:max-w-lg lg:max-w-xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-primary mb-6">
                St Mary’s Road Campus
                </h1>
                <div className="text-muted-foreground text-base md:text-lg space-y-4 leading-relaxed">
                <p>
                    A child’s first steps into education should feel like an adventure - never an obligation. The St. Mary’s Road campus is where the aLphabet journey begins — from Mom & Me through Learners.
                </p>
                <p>
                    Designed to spark imagination and nurture curiosity, it is a safe, stimulating and vibrant space where play is the heartbeat of learning. Classrooms ring with laughter, ideas, and exploration, creating an environment where joy and inquiry go hand in hand.
                </p>
                </div>
            </div>
        </div>
      </div>

       <svg width="0" height="0">
        <defs>
          <clipPath id="wave" clipPathUnits="objectBoundingBox">
            <path d="M0,0 H0.55 C0.65,0.2,0.6,0.8,0.5,1 H0 Z" />
          </clipPath>
        </defs>
      </svg>

       <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Discover & Grow</h2>
            <p className="text-muted-foreground mt-4 text-lg">
                Our youngest learners discover the world through purposefully designed spaces that inspire children to think, create, and express themselves freely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Sand & Water Play", description: "A white-sand toned sandpit and a splash pool for sensory exploration.", image: "https://picsum.photos/seed/sand-play/400/300", imageHint: "children playing sand" },
              { title: "Play & Puzzle Zones", description: "A colorful, cushioned play gym and puzzle corners for creative thinking.", image: "https://picsum.photos/seed/puzzle-zone/400/300", imageHint: "kids solving puzzles" },
              { title: "Garden & Book Corners", description: "A grass-padded garden and art-filled spaces to inspire expression.", image: "https://picsum.photos/seed/book-corner/400/300", imageHint: "child reading garden" },
            ].map((item, index) => (
              <div key={index} className="bg-background rounded-xl shadow-lg flex flex-col overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image src={item.image} alt={item.title} fill className="object-cover" data-ai-hint={item.imageHint || ""} />
                </div>
                <div className="p-8 text-center flex flex-col items-center flex-grow">
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground flex-grow">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
         <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
                     <Image
                        src="https://picsum.photos/seed/campus-care/600/800"
                        alt="A safe and caring environment for children"
                        fill
                        className="object-cover"
                        data-ai-hint="teacher helping child"
                    />
                </div>
                <div>
                     <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Freedom with Care</h2>
                    <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
                       Every inch of the campus balances freedom with care. Trained caregivers and teachers ensure that each child is supported, while strict safety measures — from CCTV-monitored hallways to supervised pick-ups — give parents complete peace of mind.
                    </p>
                    <p className="mt-4 text-lg leading-relaxed text-foreground font-semibold">
                         At St. Mary’s Road, learning is playful, safe, and deeply human — a joyful beginning to a lifelong love of learning.
                    </p>
                </div>
            </div>
         </div>
      </section>

    </div>
  );
}
