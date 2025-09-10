
"use client";

import { useState } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Menu, LogIn, ArrowRight, Phone } from "lucide-react";
import { menuData, type MenuItem } from "@/lib/menu-data";
import { slugify } from "@/lib/utils";
import { Separator } from "../ui/separator";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm p-0 flex flex-col bg-card">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Mobile navigation menu</SheetDescription>
        
        <div className="p-4 border-b">
          <Link href="/" className="text-2xl font-bold font-headline text-primary" onClick={() => setOpen(false)}>
            aLphabet
          </Link>
        </div>
        
        <div className="p-4 flex flex-col gap-3 border-b">
            <Button asChild onClick={() => setOpen(false)} size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="https://myschoolone.com/Web/Admission/ApplicationFormV2.php?iid=MzA=&ksjdkjsd=MQ==" target="_blank" rel="noopener noreferrer">Apply Now <ArrowRight /></Link>
            </Button>
            <Button asChild onClick={() => setOpen(false)} variant="outline" size="sm">
                <Link href="/enrollment/have-a-question">Contact Us <Phone /></Link>
            </Button>
        </div>

        <div className="overflow-y-auto flex-grow">
            <div className="p-4">
              <Accordion type="multiple" className="w-full">
                {menuData.menu.map((item, index) => (
                  <MobileNavItem key={index} item={item} setOpen={setOpen} />
                ))}
              </Accordion>
            </div>

            <Separator />
            
            <div className="p-4">
                <p className="font-semibold mb-4">Quick Links</p>
                <div className="flex flex-col gap-3 text-sm">
                     <Link href="/getting-involved" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Getting Involved</Link>
                      <Link href="/come-work-with-us" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Come work with us</Link>
                      <Link href="/alumni" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Alumni</Link>
                      <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Blog</Link>
                      <Button variant="outline" asChild onClick={() => setOpen(false)}>
                        <Link href="https://myschoolone.com/alphabet" target="_blank" rel="noopener noreferrer">
                          <LogIn className="mr-2 h-4 w-4" />
                          Login
                        </Link>
                      </Button>
                </div>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

const MobileNavItem = ({ item, setOpen, basePath = [] }: { item: MenuItem; setOpen: (open: boolean) => void; basePath?: string[] }) => {
  const key = Object.keys(item)[0];
  const value = item[key];
  const currentPath = [...basePath, slugify(key)];

  if (Array.isArray(value)) {
    return (
      <AccordionItem value={key}>
        <AccordionTrigger className="text-left">{key}</AccordionTrigger>
        <AccordionContent>
          <div className="pl-4 flex flex-col gap-1">
             <Link
              href={`/${currentPath.join('/')}`}
              className="block py-2 text-left w-full text-primary font-semibold"
              onClick={() => setOpen(false)}
            >
              {key} Overview
            </Link>
            {value.map((childItem, index) => (
              <MobileNavItem key={index} item={childItem} setOpen={setOpen} basePath={currentPath} />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    );
  } else {
    return (
      <Link
        href={`/${currentPath.join('/')}`}
        className="block py-3 text-left w-full border-b"
        onClick={() => setOpen(false)}
      >
        {key}
      </Link>
    );
  }
};
