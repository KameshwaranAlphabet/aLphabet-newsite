import AnimateOnScroll from "../ui/animate-on-scroll";

export default function WelcomeSection() {
    return (
        <section id="welcome-section" className="py-20 md:py-28 bg-background">
            <AnimateOnScroll className="container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight mb-6">
                    Welcome to aLphabet international School!
                </h1>
                <p className="text-base md:text-lg max-w-6xl mx-auto leading-relaxed text-muted-foreground">
                    aLphabet is an accredited IB Continuum School where learning is woven into life itself. We nurture curious, compassionate, and internationally minded learners who see beyond academics to question, explore, and shape the world with purpose. Every child’s unique spark is honored — igniting inquisitiveness, inspiring bold thinking, and empowering them to grow into changemakers who are resilient, embrace diversity, build bridges across cultures, and act with integrity to create a healthier, more connected world.
                </p>
            </AnimateOnScroll>
        </section>
    );
}
