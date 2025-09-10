import AnimateOnScroll from "../ui/animate-on-scroll";

export default function IbPowerSection() {
    return (
        <section className="py-20 md:py-32 bg-card">
            <AnimateOnScroll className="container mx-auto px-4 text-center">
                <div className="text-center mb-6">
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">The Power of IB</h2>
                    <div className="mt-4 h-1.5 w-32 bg-accent mx-auto" />
                </div>
                <p className="text-lg md:text-xl text-muted-foreground italic mb-8 max-w-6xl mx-auto">
                    What if education wasn’t about answers, but about igniting questions that change the world?
                </p>
                <p className="text-base md:text-lg text-foreground/80 max-w-6xl mx-auto leading-relaxed">
                    The International Baccalaureate is more than a curriculum — it is a philosophy of learning that empowers students to think critically, act compassionately, and navigate complexity with purpose. The IB continuum of programmes are designed to develop well-rounded individuals who can respond to today’s challenges with optimism and an open mind. At aLphabet, IB learners grow through inquiry, reflection, and global mindedness, discovering not just what to learn, but how to learn — and why it matters.
                </p>
            </AnimateOnScroll>
        </section>
    );
}
