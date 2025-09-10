import { Construction } from "lucide-react";

export default function OurNextChapterPage() {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="bg-card p-8 rounded-lg shadow-md min-h-[60vh] flex flex-col justify-center items-center text-center">
                <Construction className="h-16 w-16 text-primary mb-6" />
                <h2 className="text-3xl font-headline font-bold text-primary mb-2">Our Next Chapter is Unfolding</h2>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Something exciting is on the horizon! We are busy preparing the next stage of the aLphabet journey. Check back soon for updates on our expanding vision.
                </p>
            </div>
        </div>
    );
}
