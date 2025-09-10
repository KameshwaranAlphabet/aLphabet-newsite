
"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
    const scrollToContent = () => {
        const welcomeSection = document.getElementById('welcome-section');
        if (welcomeSection) {
            welcomeSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <section className="relative h-screen w-full overflow-hidden sticky top-0">
            <div className="absolute inset-0">
                <video
                    src="https://www.myalphabet.school/static/media/Video.993cef4371d2ba546767.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            
            <div className="relative z-10 h-full flex flex-col items-start justify-end p-8 md:p-16">
                 <div className="max-w-2xl text-left text-white">
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
                        className="font-serif text-3xl md:text-5xl font-bold leading-tight drop-shadow-lg"
                    >
                        “aLphabet does not just prepare students for the future. We help them create it.”
                    </motion.p>
                </div>
            </div>

            <button 
                onClick={scrollToContent}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white animate-bounce"
                aria-label="Scroll down"
            >
                <ChevronDown className="h-10 w-10" />
            </button>
        </section>
    );
}
