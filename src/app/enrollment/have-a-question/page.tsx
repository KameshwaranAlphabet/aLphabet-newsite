
import Image from 'next/image';
import { ContactForm } from './_components/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export default function ContactUsPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 bg-card p-6 sm:p-8 md:p-12 rounded-2xl shadow-lg">
          
          <div className="lg:col-span-3">
            <h2 className="text-2xl md:text-3xl font-headline font-semibold text-primary mb-6">Send us a Message</h2>
            <ContactForm />
          </div>

          <div className="lg:col-span-2 bg-primary/5 rounded-xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl md:text-2xl font-headline font-semibold text-primary mb-6">Contact Information</h3>
              <div className="space-y-6 text-muted-foreground">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                    <p className="text-sm">+91 12345 67890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    <p className="text-sm">admissions@myalphabet.school</p>                  </div>
                </div>
              </div>

              <div className="my-8 h-[1px] w-full bg-border" />

              <h3 className="text-xl md:text-2xl font-headline font-semibold text-primary mb-6">Our Campuses</h3>
               <div className="space-y-4 text-muted-foreground">
                 <div>
                    <div className="flex items-center gap-2 mb-1">
                        <MapPin className="h-4 w-4 text-accent flex-shrink-0" />
                        <h4 className="font-semibold text-foreground">St Mary’s Road Campus</h4>
                    </div>
                    <p className="text-sm pl-6">123, St Mary’s Road, Alwarpet, Chennai, Tamil Nadu 600018</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                        <MapPin className="h-4 w-4 text-accent flex-shrink-0" />
                        <h4 className="font-semibold text-foreground">Palavakkam Campus</h4>
                    </div>
                    <p className="text-sm pl-6">456, Beach Road, Palavakkam, Chennai, Tamil Nadu 600041</p>
                  </div>
               </div>
            </div>
             <div className="relative h-48 mt-8 rounded-lg overflow-hidden">
                <Image
                    src="https://picsum.photos/seed/contact-map/400/300"
                    alt="Map of our location"
                    fill
                    className="object-cover"
                    data-ai-hint="abstract map"
                />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
