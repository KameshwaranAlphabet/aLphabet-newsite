
"use client";

import React, { useState } from 'react';
import Link from "next/link";
import { Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { menuData } from "@/lib/menu-data";
import { slugify } from '@/lib/utils';
import { Separator } from '../ui/separator';
import Image from 'next/image';

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      const formData = new FormData();
      formData.append("email", email);

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzz4E2PAZ-fbq6PAiE5aEafLLPQPJ3g-cB7lDl3TplUGDHRC0JkRQGlCIWFa0JoMx0/exec",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        setStatus("✅ Subscribed successfully!");
        setEmail("");
        setTimeout(() => setStatus(""), 5000);
      } else {
        throw new Error("Network response was not ok.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("❌ Submission failed. Try again.");
    }
  };
  
  const footerLinks = menuData.menu.slice(0, 4); // Take first 4 main menu items for columns

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/aLphabet.Chennai/" },
    { name: "Twitter", icon: Twitter, href: "https://x.com/alphabetschool" },
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/alphabet.school/" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/channel/UCwyivjWX13OIbN35IFBpKuw" },
  ]

  const footerLogos = [
      { name: "IB", logo: "https://www.myalphabet.school/static/media/ib-logo.c1768853b497a6f0590a.png" },
      { name: "MSA", logo: "https://www.myalphabet.school/static/media/msa-logo.84617e92da22572185c6.png" },
      { name: "College Board", logo: "https://www.myalphabet.school/static/media/college-board-logo.52a9a852a48811b74a2b.png" },
      { name: "TAISI", logo: "https://www.myalphabet.school/static/media/taisi-logo.85f812239f15a133d599.png" },
  ]

  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8">
          
          <div className="col-span-2 lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
                 {footerLogos.map((logo) => (
                    <div key={logo.name} className="relative h-12 w-full">
                        <Image src={logo.logo} alt={`${logo.name} logo`} fill className="object-contain" />
                    </div>
                ))}
            </div>
          </div>

          {footerLinks.map(item => {
            const title = Object.keys(item)[0];
            const children = item[title];
            const parentPath = `/${slugify(title)}`;
            
            return (
              <div key={title} className="col-span-1">
                <h3 className="font-semibold tracking-wider uppercase text-sm text-primary/70">{title}</h3>
                <ul className="mt-4 space-y-3">
                  {Array.isArray(children) && children.slice(0,6).map(childItem => {
                     const childTitle = Object.keys(childItem)[0];
                     const childPath = `${parentPath}/${slugify(childTitle)}`;
                     return (
                      <li key={childTitle}>
                        <Link href={childPath} className="text-sm hover:text-primary transition-colors text-muted-foreground">{childTitle}</Link>
                      </li>
                     )
                  })}
                </ul>
              </div>
            )
          })}
          
          <div className="col-span-1">
             <h3 className="font-semibold tracking-wider uppercase text-sm text-primary/70">Connect</h3>
             <div className="mt-4 flex flex-wrap gap-4">
                {socialLinks.map(social => (
                    <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
                        <social.icon className="h-5 w-5" />
                        <span className="sr-only">{social.name}</span>
                    </Link>
                ))}
             </div>
             <div className="mt-4 space-y-3 text-sm">
                <Link href="/about-alphabet/campuses/st-marys-road" className="flex items-center gap-2 hover:text-primary transition-colors text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    St. Mary's Road
                </Link>
                <Link href="/about-alphabet/campuses/palavakkam" className="flex items-center gap-2 hover:text-primary transition-colors text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    Palavakkam
                </Link>
                <a href="mailto:admissions@myalphabet.school" className="flex items-center gap-2 hover:text-primary transition-colors text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    admissions
                </a>
             </div>
          </div>
        </div>

        <div className="mt-12 max-w-5xl mx-auto">
            <div className="bg-primary/5 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h3 className="text-lg font-semibold text-primary mb-1">Stay Updated</h3>
                    <p className="text-sm text-muted-foreground">Subscribe to our newsletter for the latest news and updates.</p>
                </div>
                <form onSubmit={handleSubmit} className="flex w-full md:w-auto flex-col sm:flex-row gap-2">
                    <Input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your.email@address.com"
                        className="w-full md:w-auto"
                    />
                    <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Subscribe <ArrowRight className="ml-2" />
                    </Button>
                </form>
            </div>
            {status && <p className="text-muted-foreground mt-2 text-sm text-center md:text-left">{status}</p>}
        </div>

        <Separator className="my-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground text-center md:text-left">
            <p className="mb-4 md:mb-0">
                &copy; {new Date().getFullYear()} aLphabet International School. All Rights Reserved.
            </p>
             <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm">
                <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
