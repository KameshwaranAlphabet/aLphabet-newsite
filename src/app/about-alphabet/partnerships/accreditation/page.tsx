
import { Globe, Award, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const accreditations = [
  {
    name: 'IB Continuum World School',
    logo: 'https://www.myalphabet.school/static/media/ib-logo.c1768853b497a6f0590a.png',
    description: [
      'We are proud to be an IB Continuum World School, offering the complete International Baccalaureate pathway - from the Early Years Programme (EYP) and Primary Years Programme (PYP) through the Middle Years Programme (MYP) and culminating in the Diploma Programme (DP).',
      'This continuum empowers our learners to grow as inquirers, thinkers and compassionate global citizens, equipped with the skills and mindset to thrive in an ever-changing world. Being a part of a complete IB school means your child experiences a seamless, future-ready education journey - one that builds character, confidence, and curiosity at every stage.',
    ],
  },
  {
    name: 'Middle States Association',
    logo: 'https://www.myalphabet.school/static/media/msa-logo.84617e92da22572185c6.png',
    description: [
      'Middle States Association (MSA), based out of the United States was founded in 1887, and is a respected, effective, and time-tested methodology for school growth. It is an ongoing, voluntary cycle of comprehensive internal and external assessments, short- and long-term strategic planning, and periodic reporting sustained by professional partnership and support.',
      'The accreditation helps students obtain the United States (US) High-School Diploma - MSA, along with the IB DP Certificate once they graduate from Grade XII. As an MSA accredited school, aLphabet is recognised as a leader in providing academic excellence.',
    ],
  },
];

export default function AccreditationsPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      {/* Hero Section */}
      <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
          <Image
              src="https://picsum.photos/seed/accreditation-hero/1920/1080"
              alt="Accreditation"
              fill
              className="object-cover -z-10"
              priority
              data-ai-hint="official document seal"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent -z-10" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
               <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">Accreditation</h1>
               <p className="mt-4 text-lg md:text-xl max-w-3xl text-white/90 drop-shadow-md">
                Our commitment to global standards of excellence is validated by the world’s most respected educational bodies.
              </p>
          </div>
      </section>

      <div className="relative z-10 bg-background">
        {/* Accreditations Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
              {accreditations.map((acc, index) => (
                <div key={acc.name} className={`flex flex-col items-center text-center lg:text-left lg:items-start ${index === 1 ? 'lg:col-start-1 lg:row-start-2' : ''}`}>
                  <div className="relative h-24 w-48 mb-6">
                      <Image src={acc.logo} alt={`${acc.name} Logo`} fill className="object-contain" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary mb-4">{acc.name}</h2>
                  <div className="text-muted-foreground space-y-4">
                      {acc.description.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                </div>
              ))}
              <div className="relative row-span-2 hidden lg:flex items-center justify-center">
                <Image src="https://picsum.photos/seed/world-map/600/600" alt="World map showing global connections" width={500} height={500} className="rounded-full object-cover shadow-2xl" data-ai-hint="abstract world map" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
