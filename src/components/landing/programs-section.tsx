import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "../ui/animate-on-scroll";

const programs = [
    {
        name: "Kindergarten",
        description: "Nurturing the earliest sparks of curiosity through play, discovery and connection.",
        link: "/pathways/the-international-baccalaureate/kindergarten",
        image: "https://www.myalphabet.school/static/media/pyp.4828f73183220de4b325.png",
        imageHint: "primary education"
    },
    {
        name: "Early Years Programme",
        description: "Encouraging children to ask questions, explore ideas, and make sense of the world around them.",
        link: "/pathways/the-international-baccalaureate/early-years-programme-eyp",
        image: "https://www.myalphabet.school/static/media/pyp.4828f73183220de4b325.png",
        imageHint: "early education"
    },
    {
        name: "Primary Years Programme",
        description: "Building on curiosity to develop independence, creativity and a sense of responsibility.",
        link: "/pathways/the-international-baccalaureate/primary-years-programme-pyp",
        image: "https://www.myalphabet.school/static/media/pyp.4828f73183220de4b325.png",
        imageHint: "primary education"
    },
    {
        name: "Middle Years Programme",
        description: "Challenging learners to think critically, reflect deeply, and embrace complexity.",
        link: "/pathways/the-international-baccalaureate/middle-years-programme-myp",
        image: "https://www.myalphabet.school/static/media/myp.9ac4533fd60301a14197.png",
        imageHint: "secondary education"
    },
    {
        name: "Diploma Programme",
        description: "Inspiring academic excellence and developing a global perspective to shape a better world.",
        link: "/pathways/the-international-baccalaureate/diploma-programme-dp",
        image: "https://www.myalphabet.school/static/media/dp.05c334f5991a1c953530.png",
        imageHint: "diploma programme"
    }
];

export default function ProgramsSection() {
    return (
        <section className="py-20 md:py-28 bg-background">
            <div className="container mx-auto px-4">
                <AnimateOnScroll className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">Our Programs</h2>
                    <div className="mt-4 h-1.5 w-32 bg-accent mx-auto" />
                </AnimateOnScroll>
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-stretch justify-center max-w-6xl mx-auto">
                    {programs.map((program, index) => (
                       <AnimateOnScroll key={program.name} delay={150 * index} className="flex justify-center h-full">
                         <Link href={program.link} className="block w-full max-w-sm h-full">
                            <Card className="bg-card rounded-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col text-center p-8 items-center justify-center">
                                <div className="relative h-20 w-20 mb-6">
                                    <Image
                                        src={program.image}
                                        alt={`${program.name} Logo`}
                                        fill
                                        className="object-contain"
                                        data-ai-hint={program.imageHint}
                                    />
                                </div>
                                <h3 className="text-xl font-headline font-semibold mb-3 text-primary">{program.name}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed flex-grow">{program.description}</p>
                            </Card>
                        </Link>
                       </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
}
