
"use client";

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, User, Calendar, Tag } from 'lucide-react';
import React from 'react';

interface Post {
    id: number;
    title: { rendered: string };
    content: { rendered: string };
    date: string;
    _embedded: {
        author: { name: string }[];
        'wp:featuredmedia'?: { source_url: string }[];
        'wp:term'?: { name: string; taxonomy: string }[][];
    };
}

const extractFirstImageSrc = (html: string) => {
    if (typeof window === 'undefined') return 'https://placehold.co/1200/400';
    const div = document.createElement('div');
    div.innerHTML = html;
    const img = div.querySelector('img');
    return img?.src || 'https://placehold.co/1200/400';
};


export default function BlogPostPage({ params }: { params: { id: string } }) {
    const { id } = params;
    const [post, setPost] = useState<Post | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const fetchPost = async () => {
            try {
                const response = await fetch(`https://blogs.myalphabet.school/wp-json/wp/v2/posts/${id}?_embed`);
                if (!response.ok) {
                    throw new Error('Post not found');
                }
                const data: Post = await response.json();
                setPost(data);
            } catch (error) {
                console.error("Failed to fetch post:", error);
                setPost(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="animate-pulse">
                    <div className="h-8 bg-muted rounded w-3/4 mb-4"></div>
                    <div className="h-96 bg-muted rounded-lg mb-8"></div>
                    <div className="space-y-4">
                        <div className="h-4 bg-muted rounded w-full"></div>
                        <div className="h-4 bg-muted rounded w-full"></div>
                        <div className="h-4 bg-muted rounded w-5/6"></div>
                        <div className="h-4 bg-muted rounded w-3/4"></div>
                    </div>
                </div>
            </div>
        )
    }

    if (!post) {
        notFound();
    }

    const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || extractFirstImageSrc(post.content.rendered);
    const author = post._embedded?.author?.[0]?.name || 'aLphabet School';
    const postDate = new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    
    // Correctly extract categories from the wp:term array.
    // The terms can be in any of the nested arrays, so we check them all.
    const categories = post._embedded?.['wp:term']
      ?.find(termGroup => termGroup.some(term => term.taxonomy === 'category'))
      ?.filter(term => term.taxonomy === 'category')
      .map(c => c.name)
      .join(', ') || '';

    const title = post.title.rendered;

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
                <Image
                    src={imageUrl}
                    alt={title}
                    fill
                    className="object-cover -z-10"
                    priority
                    data-ai-hint="article feature image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/40 -z-10" />
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
                    <h1 
                        className="text-3xl md:text-5xl font-headline font-bold drop-shadow-lg max-w-4xl"
                        dangerouslySetInnerHTML={{ __html: title }}
                    />
                </div>
            </section>

            <article className="relative z-10 bg-background container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
               <div className="max-w-4xl mx-auto">
                 <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground mb-8 text-sm">
                        <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>{postDate}</span>
                        </div>
                        {categories && (
                            <div className="flex items-center gap-2">
                                <Tag className="h-4 w-4" />
                                <span>{categories}</span>
                            </div>
                        )}
                    </div>
                    <div
                        className="prose prose-lg lg:prose-xl max-w-none text-foreground/90"
                        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
                    />
               </div>
            </article>
        </div>
    );
}
