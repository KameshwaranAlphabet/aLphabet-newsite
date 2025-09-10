
"use client";

import { Button } from "@/components/ui/button";
import { Megaphone, LogIn } from "lucide-react";
import Link from "next/link";

export default function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="w-full h-12 flex items-center justify-center lg:justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <Megaphone className="h-5 w-5 flex-shrink-0" />
          <span className="text-sm font-medium hidden sm:inline">Latest Update:</span>
          <Link href="/blog/updates" className="text-sm underline hover:text-primary-foreground/80 transition-colors truncate">
            Summer Program Enrollment is now open!
          </Link>
        </div>
        
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link href="/getting-involved" className="hover:text-primary-foreground/80 transition-colors">Getting Involved</Link>
          <Link href="/come-work-with-us" className="hover:text-primary-foreground/80 transition-colors">Come work with us</Link>
          <Link href="/alumni" className="hover:text-primary-foreground/80 transition-colors">Alumni</Link>
          <Link href="/blog" className="hover:text-primary-foreground/80 transition-colors">Blog</Link>
          <Button variant="ghost" size="sm" className="hover:bg-primary/20 hover:text-primary-foreground" asChild>
            <Link href="https://myschoolone.com/alphabet" target="_blank" rel="noopener noreferrer">
              <LogIn className="mr-2 h-4 w-4" />
              Login
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
