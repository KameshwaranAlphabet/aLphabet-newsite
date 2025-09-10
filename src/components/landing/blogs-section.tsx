
"use client";

import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import AnimateOnScroll from '../ui/animate-on-scroll';

const stripHtml = (html: string) => {
    if (typeof window === 'undefined') return '';
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
};

const limitWords = (text: string, wordLimit: number) => {
    const words = text.trim().split(/\s+/);
    return words.slice(0, wordLimit).join(' ') + (words.length > wordLimit ? '...' : '');
};

const extractFirstImageSrc = (html: string) => {
    if (typeof window === 'undefined') return 'https://placehold.co/400/250';
    const div = document.createElement('div');
    div.innerHTML = html;
    const img = div.querySelector('img');
    return img?.src || 'https://placehold.co/400/250';
};

interface BlogPost {
    id: number;
    title: string;
    date: string;
    author: string;
    image: string;
    excerpt: string;
    fullContent: string;
}

const BlogsSection = () => {
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

    useEffect(() => {
       const fetchPosts = async () => {
            try {
                const response = await fetch('https://blogs.myalphabet.school/wp-json/wp/v2/posts?_embed');
                const data = await response.json();
                const posts = data.map((post: any) => {
                    const rawExcerpt = stripHtml(post.content.rendered);
                    const shortExcerpt = limitWords(rawExcerpt, 20);

                    return {
                        id: post.id,
                        title: post.title.rendered,
                        date: new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                        author: post._embedded?.author?.[0]?.name || 'Unknown',
                        image:
                        post._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
                        extractFirstImageSrc(post.content.rendered),
                        excerpt: shortExcerpt,
                        fullContent: post.content.rendered,
                    };
                });

                setBlogPosts(posts);
            } catch (error) {
                console.error("Failed to fetch blog posts:", error);
            }
        };

        fetchPosts();
    }, []);

    return (
        <section id="blogs" className="py-20 md:py-28 bg-card">
            <div className="container mx-auto text-center px-4">
                <AnimateOnScroll>
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">Our Latest Blogs</h2>
                    <div className="mt-4 h-1 w-32 bg-accent mx-auto" />
                </AnimateOnScroll>
                <AnimateOnScroll delay={150}>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto mt-6 mb-16">
                        Dive deeper into educational insights, school news, and thought leadership from our community.
                    </p>
                </AnimateOnScroll>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {blogPosts.slice(0, 3).map((post, index) => (
                        <AnimateOnScroll key={post.id} delay={300 + index * 150} className="h-full">
                            <div
                                className="bg-background rounded-lg shadow-lg overflow-hidden h-full flex flex-col"
                            >
                                <div className="relative w-full h-56">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover"
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = 'https://placehold.co/400/250';
                                        }}
                                        data-ai-hint="blog abstract"
                                    />
                                </div>
                                <div className="p-6 text-left flex flex-col flex-grow">
                                    <p className="text-muted-foreground text-sm mb-2">{post.date}</p>
                                    <h3 className="text-xl font-semibold text-primary mb-3 line-clamp-2" dangerouslySetInnerHTML={{ __html: post.title }} />
                                    <p className="text-muted-foreground text-sm mb-2 flex items-center">
                                        <User className="w-4 h-4 mr-2 text-muted-foreground" /> {post.author}
                                    </p>
                                    <p className="text-muted-foreground mb-4 line-clamp-3 flex-grow">{post.excerpt}</p>
                                    <Link href={`/blog/${post.id}`} className="text-primary-foreground hover:text-primary-foreground font-medium flex items-center group mt-auto bg-primary hover:bg-primary/90 rounded-full px-4 py-2 w-fit text-sm">
                                        Read Article
                                        <span className="ml-1 transition-transform duration-200 group-hover:translate-x-1">&#8594;</span>
                                    </Link>
                                </div>
                            </div>
                        </AnimateOnScroll>
                    ))}
                </div>

                <AnimateOnScroll delay={500}>
                    <div className="mt-16">
                        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full">
                           <Link href="/blog">View All Blogs</Link>
                        </Button>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
};

export default BlogsSection;
