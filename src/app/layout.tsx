
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Chatbot from '@/components/chatbot/chatbot';
import TopBar from '@/components/layout/top-bar';
import { cn } from '@/lib/utils';
import { poppins, playfairDisplay } from '@/app/fonts';

export const metadata: Metadata = {
  title: 'aLphabet International School',
  description: 'The official website for aLphabet International School.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={cn(
          "font-body bg-background text-foreground antialiased relative",
          poppins.variable,
          playfairDisplay.variable
        )}>
        <div className="relative z-50">
          <TopBar />
        </div>
        <Header />
        <main className="relative">{children}</main>
        <Chatbot />
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
