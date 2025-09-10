
"use client";

import React from 'react';
import Image from 'next/image';
import AnimateOnScroll from '../ui/animate-on-scroll';

const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center">
        {[...Array(rating)].map((_, i) => (
            <svg
                key={i}
                className="w-5 h-5 text-accent fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
            >
                <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
            </svg>
        ))}
    </div>
);

const TestimonialsSection = () => {
    const testimonials = [
       {
            avatar: 'https://i.pravatar.cc/150?u=jun',
            name: 'Jun Park',
            school: 'Parent at Alphabet School',
            quote: "We are so happy with how AssessPrep supports our child’s learning at Alphabet School. It’s preparing them for the future while keeping up with the latest digital tools.",
            rating: 5,
        },
        {
            avatar: 'https://i.pravatar.cc/150?u=farah',
            name: 'Farah Misquitta',
            school: 'Parent at Alphabet School',
            quote: "AssessPrep has made a big difference for our child—interactive lessons, digital labs, and a safe online environment make learning exciting and effective.",
            rating: 5,
        },
        {
            avatar: 'https://i.pravatar.cc/150?u=vanessa',
            name: 'Vanessa L.',
            school: 'Parent at Alphabet School',
            quote: "We’ve seen teachers spend more time giving our child personal guidance instead of just grading work. That extra attention has boosted their confidence.",
            rating: 5,
        },
    ];

    const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

    return (
        <section id="testimonials" className="py-20 md:py-28 bg-card">
            <div className="container mx-auto text-center px-4">
                <AnimateOnScroll>
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">Testimonials</h2>
                    <div className="mt-4 h-1.5 w-32 bg-accent mx-auto" />
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto mt-6 mb-16">
                            Hear directly from our students, parents, and alumni about their experiences at aLphabet.
                    </p>
                </AnimateOnScroll>
                <AnimateOnScroll delay={150}>
                    <div
                        className="group relative flex overflow-hidden max-w-6xl mx-auto"
                        style={{
                            maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                        }}
                    >
                        <div className="flex flex-nowrap animate-scroll group-hover:[animation-play-state:paused]">
                            {duplicatedTestimonials.map((testimonial, index) => (
                                <div key={index} className="flex-shrink-0 w-full max-w-md mx-4">
                                    <div className="flex flex-col justify-between h-full bg-background p-8 rounded-2xl shadow-lg border">
                                        <div>
                                            <div className="flex items-center justify-between mb-6">
                                                <div className="flex items-center text-left">
                                                    <Image
                                                        src={testimonial.avatar}
                                                        alt={testimonial.name}
                                                        width={56}
                                                        height={56}
                                                        className="w-14 h-14 rounded-full object-cover mr-4 border-2"
                                                    />
                                                    <div>
                                                        <p className="font-bold text-foreground">{testimonial.name}</p>
                                                        <p className="text-sm text-muted-foreground">{testimonial.school}</p>
                                                    </div>
                                                </div>
                                                <div className="hidden sm:block">
                                                <StarRating rating={testimonial.rating} />
                                                </div>
                                            </div>
                                            <p className="text-muted-foreground text-left text-base md:text-lg leading-relaxed">
                                                {testimonial.quote}
                                            </p>
                                        </div>
                                        <div className="block sm:hidden self-start mt-4">
                                        <StarRating rating={testimonial.rating} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
};

export default TestimonialsSection;
