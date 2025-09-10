
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function PalavakkamCampusPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      <div className="relative min-h-[calc(100vh)] w-full overflow-hidden">
        <div className="absolute inset-0">
             <Image
                src="https://picsum.photos/seed/palavakkam-hero/1200/1000"
                alt="Modern school campus with happy students"
                fill
                className="object-cover"
                data-ai-hint="modern school campus"
            />
             <div className="absolute inset-0 bg-primary/20"></div>
        </div>
        <div 
            className="relative h-[calc(100vh)] bg-background/90 backdrop-blur-sm p-8 md:p-12 lg:p-16 flex flex-col justify-center"
            style={{ clipPath: 'url(#wave)' }}
        >
            <div className="max-w-md md:max-w-lg lg:max-w-xl">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-primary mb-6">
                Palavakkam Campus
                </h1>
                <div className="text-muted-foreground text-base md:text-lg space-y-4 leading-relaxed">
                <p>
                    At the heart of our vision for a global learning community stands the Palavakkam campus—a dynamic space where education goes far beyond classrooms. From our tiniest learners in Toddlers to young adults stepping into the world after Grade XII, every child here is nurtured, challenged, and empowered to take ownership of what, why, and how they learn. 
                </p>
                <p>
                    This is not just a campus; it is a living, breathing environment designed to inspire curiosity, creativity, and confidence.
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
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A World of Opportunity</h2>
            <p className="text-muted-foreground mt-4 text-lg">
                Spread across 60,000 square feet, our campus brings together world-class infrastructure and an atmosphere that fuels growth in every direction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "World-Class Infrastructure", description: "Wifi-enabled classrooms, state-of-the-art science labs, and a library with over 30,000 books.", image: "https://picsum.photos/seed/palavakkam-infra/400/300", imageHint: "modern classroom library" },
              { title: "Holistic Development", description: "Dedicated sports arenas, a turf football field, cushioned basketball courts, and studios for performing arts, design, and film.", image: "https://picsum.photos/seed/palavakkam-sports/400/300", imageHint: "students playing football" },
              { title: "Vibrant Learning Spaces", description: "An organic garden, intriguing breakout spaces, dedicated playgrounds, and a lively cafeteria for connection and collaboration.", image: "https://picsum.photos/seed/palavakkam-garden/400/300", imageHint: "students in garden" },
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
                        src="https://picsum.photos/seed/palavakkam-care/600/800"
                        alt="A safe and caring environment for children"
                        fill
                        className="object-cover"
                        data-ai-hint="school nurse office"
                    />
                </div>
                <div>
                     <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Safe & Nurturing Environment</h2>
                    <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
                       Safety and wellbeing are woven into the very fabric of the campus—with a fully air-conditioned environment, an on-site infirmary staffed by Apollo Hospital-trained professionals, and carefully monitored transport equipped with GPS tracking, CCTV, and trained caregivers.
                    </p>
                    <p className="mt-4 text-lg leading-relaxed text-foreground font-semibold">
                         The Palavakkam campus is a community where children thrive, parents feel connected, and the future is shaped with intention.
                    </p>
                </div>
            </div>
         </div>
      </section>

    </div>
  );
}
