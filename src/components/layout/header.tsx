
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  
  const pagesWithSpecialHeader = [
    '/',
    '/about-alphabet/guiding-statements',
    '/about-alphabet/partnerships/accreditation',
    '/about-alphabet/partnerships/affiliations',
    '/about-alphabet/campuses',
    '/pathways/the-international-baccalaureate/kindergarten',
    '/pathways/the-international-baccalaureate/early-years-programme-eyp',
    '/pathways/the-international-baccalaureate/primary-years-programme-pyp',
    '/pathways/the-international-baccalaureate/middle-years-programme-myp',
    '/pathways/the-international-baccalaureate/diploma-programme-dp',
    '/blog',
    '/come-work-with-us',
    '/about-alphabet/campuses/palavakkam',
    '/about-alphabet/campuses/st-marys-road'
  ];

  const isSpecialHeroPage = pagesWithSpecialHeader.some(p => pathname.startsWith(p)) || (pathname.startsWith('/blog/') && pathname.length > '/blog/'.length);

  useEffect(() => {
    const handleScroll = () => {
      let offset = window.innerHeight * 0.75; 

      const fullHeightPages = [
        '/',
        '/pathways/the-international-baccalaureate/kindergarten',
        '/about-alphabet/campuses/palavakkam',
        '/about-alphabet/campuses/st-marys-road'
      ];

      if (fullHeightPages.includes(pathname)) {
        offset = window.innerHeight;
      }
      
      setIsScrolled(window.scrollY > offset);
    };
    
    if (isSpecialHeroPage) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll(); 
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setIsScrolled(true);
    }
  }, [pathname, isSpecialHeroPage]);

  const headerStyles = cn(
    "sticky top-0 z-40 w-full transition-all duration-300",
    isSpecialHeroPage ? 'text-white' : 'text-foreground',
    {
      'bg-transparent': isSpecialHeroPage && !isScrolled,
      'bg-white/90 backdrop-blur-xl shadow-lg': !isSpecialHeroPage || isScrolled
    },
    {
        'text-foreground': !isSpecialHeroPage || isScrolled
    }
  );
  
  const logoSrc = (isSpecialHeroPage && !isScrolled) 
    ? "https://www.myalphabet.school/static/media/alphabet-logo-white.450314fd7272c6a47d50.png"
    : "https://www.myalphabet.school/static/media/alphabet-logo.21fc2646e59947790315.png";


  return (
    <header className={headerStyles}>
        <div className="h-24 flex items-center justify-between px-4 sm:px-6 lg:px-8 w-full">
          <Link href="/" className="relative w-40 h-12">
            <Image
              src={logoSrc}
              alt="aLphabet International School Logo"
              fill
              className="object-contain"
              priority
            />
          </Link>
          
          <div className="hidden lg:flex items-center gap-4">
            <DesktopNav />
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild className="hidden lg:inline-flex">
              <Link href="/enrollment/have-a-question">Contact Us</Link>
            </Button>
            <Button asChild className="hidden lg:inline-flex bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="https://myschoolone.com/Web/Admission/ApplicationFormV2.php?iid=MzA=&ksjdkjsd=MQ==" target="_blank" rel="noopener noreferrer">Apply Now</Link>
            </Button>
            <div className="lg:hidden">
              <MobileNav />
            </div>
          </div>
        </div>
    </header>
  );
};

export default Header;

    
