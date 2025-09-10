
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const affiliations = [
  {
    name: 'College Board',
    logo: 'https://www.myalphabet.school/static/media/college-board-logo.52a9a852a48811b74a2b.png',
    description:
      'As a College Board member school, we offer students access to globally recognized programs like the SAT, opening doors to top universities worldwide.',
  },
  {
    name: 'The Association of International Schools of India (TAISI)',
    logo: 'https://www.myalphabet.school/static/media/taisi-logo.85f812239f15a133d599.png',
    description:
      'Through our membership in TAISI, we collaborate with leading international schools across India, sharing best practices and enriching our students’ learning experiences.',
  },
  {
    name: 'Universities and College Admissions Services (UCAS)',
    logo: 'https://www.myalphabet.school/static/media/ucas-logo.6a94f065360ca034335a.png',
    description:
      'Our UCAS affiliation streamlines the application process for students aspiring to study in the United Kingdom, ensuring guidance and recognition at every step.',
  },
  {
    name: 'National Association for College Admission Counseling (NACAC)',
    logo: 'https://www.myalphabet.school/static/media/nacac-logo.7594d7641219d3b36485.png',
    description:
      'Membership in NACAC connects us to a global network of admission professionals, strengthening the support we provide families in navigating higher education pathways.',
  },
  {
    name: 'International Association for College Admission Counseling (ACAC)',
    logo: 'https://placehold.co/150x60/E2E8F0/4A5568?text=Intl+ACAC',
    description:
      'Being part of International ACAC ensures our students benefit from worldwide expertise in university counseling and global admissions trends.',
  },
  {
    name: 'International Schools Sports Organization (ISSO)',
    logo: 'https://placehold.co/150x60/E2E8F0/4A5568?text=ISSO',
    description:
      'ISSO membership helps aLphabet play a pivotal role in the realm of school sports by fostering athletic talent and cultivating a strong sports culture.',
  },
  {
    name: 'Scholastic Assessment Test (SAT)',
    logo: 'https://placehold.co/150x60/E2E8F0/4A5568?text=SAT+Center',
    description:
      'aLphabet is an SAT test center. We provide our students and others in the community the convenience of taking this globally recognized exam right on our campus.',
  },
];

export default function AffiliationsPage() {
  return (
    <div className="bg-background text-foreground -mt-[96px]">
      {/* Hero Section */}
      <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
          <Image
              src="https://picsum.photos/seed/affiliations-hero/1920/1080"
              alt="Our Global Affiliations"
              fill
              className="object-cover -z-10"
              priority
              data-ai-hint="global network connections"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent -z-10" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
               <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">Our Global Affiliations</h1>
               <p className="mt-4 text-lg md:text-xl max-w-3xl text-white/90 drop-shadow-md">
                We partner with leading organizations to provide our students with unparalleled opportunities and support.
              </p>
          </div>
      </section>
      
      <div className="relative z-10 bg-background">
        {/* Affiliations Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {affiliations.map((aff) => (
                <div key={aff.name} className="bg-card p-6 rounded-2xl shadow-lg flex flex-col items-center text-center h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                   <div className="relative h-16 w-36 mb-6">
                      <Image src={aff.logo} alt={`${aff.name} Logo`} fill className="object-contain" />
                   </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3 flex-grow">{aff.name}</h3>
                  <p className="text-muted-foreground text-sm">{aff.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
