
"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Being an IB learner means I'm not just memorizing facts, I'm learning how to think for myself and ask big questions. It's prepared me to be curious about everything.",
    name: "Aarav Sharma",
    role: "Student, Grade 11",
    avatar: "https://i.pravatar.cc/150?u=student1"
  },
   {
    quote: "The focus on inquiry and critical thinking has been transformative. I'm not afraid to tackle complex problems because the IB has taught me how to approach them.",
    name: "Anika Reddy",
    role: "Alumna, Class of 2022",
    avatar: "https://i.pravatar.cc/150?u=student2"
  },
];

export function CommunityVoicesCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <Card className="bg-primary/5 border-primary/10 shadow-lg">
        <CardContent className="p-6">
             <Carousel
                plugins={[plugin.current]}
                className="w-full"
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
                opts={{
                    loop: true,
                }}
                >
                <CarouselContent>
                    {testimonials.map((testimonial, index) => (
                    <CarouselItem key={index}>
                        <div className="p-1">
                            <div className="flex flex-col items-center text-center">
                               <Quote className="w-10 h-10 text-accent mb-4" />
                               <p className="text-muted-foreground italic mb-6">
                                 "{testimonial.quote}"
                               </p>
                               <div className="flex items-center gap-4">
                                  <Image 
                                    src={testimonial.avatar} 
                                    alt={testimonial.name} 
                                    width={48} 
                                    height={48} 
                                    className="rounded-full border-2 border-accent"
                                    />
                                  <div>
                                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                  </div>
                               </div>
                            </div>
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </CardContent>
    </Card>
  );
}
