import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "../ui/animate-on-scroll";

const campusLifeEvents = [
    {
        title: "Annual Design Expo",
        date: "May 15, 2024",
        image: "https://picsum.photos/seed/design-expo/400/300",
        imageHint: "student presenting project",
        link: "/student-life/design-expo",
        category: "Academics"
    },
    {
        title: "Inter-house Sports Meet",
        date: "May 22, 2024",
        image: "https://picsum.photos/seed/sports-meet/400/300",
        imageHint: "students running race",
        link: "/student-life/inter-house-competitions",
        category: "Athletics"
    },
    {
        title: "World Scholars Cup Victory",
        date: "May 29, 2024",
        image: "https://picsum.photos/seed/scholars-cup/400/300",
        imageHint: "students with trophies",
        link: "/student-life/world-scholars-cup",
        category: "Achievements"
    }
];

export default function CampusLifeSection() {
    return (
        <section className="py-20 md:py-28 bg-card">
            <div className="container mx-auto px-4">
                <AnimateOnScroll className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">Campus Life</h2>
                    <div className="mt-4 h-1.5 w-32 bg-accent mx-auto" />
                </AnimateOnScroll>
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {campusLifeEvents.map((event, index) => (
                        <AnimateOnScroll key={event.title} delay={150 * index}>
                            <Link href={event.link} className="group block h-full">
                                <Card className="overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2 h-full flex flex-col">
                                    <div className="relative h-52">
                                        <Image src={event.image} alt={event.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={event.imageHint} />
                                    </div>
                                    <CardContent className="p-6 flex flex-col flex-grow">
                                        <p className="text-sm font-semibold text-accent mb-2">{event.category}</p>
                                        <h3 className="text-xl font-headline font-bold mb-3">{event.title}</h3>
                                        <p className="text-muted-foreground text-sm mt-auto">{event.date}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
}
