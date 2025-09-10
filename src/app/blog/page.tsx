
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useInView } from 'react-intersection-observer';
import { User, ChevronRight, Tag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// --- Helper Component for Scroll Animations ---
const AnimateOnScroll = ({ children, delay = 0, className = '' }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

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
    categoryIds: number[];
}

interface Category {
    id: number;
    name: string;
    count: number;
}

export default function AllBlogsPage() {
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | 'all'>('all');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
       const fetchAllData = async () => {
            try {
                const [postsResponse, categoriesResponse] = await Promise.all([
                    fetch('https://blogs.myalphabet.school/wp-json/wp/v2/posts?_embed&per_page=100'),
                    fetch('https://blogs.myalphabet.school/wp-json/wp/v2/categories?per_page=100')
                ]);

                const postsData = await postsResponse.json();
                const categoriesData = await categoriesResponse.json();

                const posts = postsData.map((post: any) => {
                    const rawExcerpt = stripHtml(post.content.rendered);
                    const shortExcerpt = limitWords(rawExcerpt, 20);

                    return {
                        id: post.id,
                        title: post.title.rendered,
                        date: new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                        author: post._embedded?.author?.[0]?.name || 'Unknown',
                        image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || extractFirstImageSrc(post.content.rendered),
                        excerpt: shortExcerpt,
                        fullContent: post.content.rendered,
                        categoryIds: post.categories || [],
                    };
                });

                // Filter out "Uncategorized" and categories with 0 posts
                const filteredCategories = categoriesData.filter((cat: any) => cat.name !== 'Uncategorized' && cat.count > 0);
                
                setBlogPosts(posts);
                setCategories(filteredCategories);

            } catch (error) {
                console.error("Failed to fetch blog data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAllData();
    }, []);
    
    const filteredPosts = useMemo(() => {
        if (selectedCategoryId === 'all') {
            return blogPosts;
        }
        return blogPosts.filter(post => post.categoryIds.includes(selectedCategoryId));
    }, [selectedCategoryId, blogPosts]);

    return (
        <div className="bg-background text-foreground -mt-[96px]">
             <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0">
                <Image
                    src="https://picsum.photos/seed/blog-hero/1920/1080"
                    alt="Our Blog"
                    fill
                    className="object-cover -z-10"
                    priority
                    data-ai-hint="writing desk flatlay"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent -z-10" />
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
                    <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                        Our Blog
                    </h1>
                    <p className="mt-4 text-lg md:text-xl max-w-3xl text-white/90 drop-shadow-md">
                        Insights, news, and stories from the aLphabet community.
                    </p>
                </div>
            </section>

            <main className="relative z-10 bg-background container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                 {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="bg-card rounded-lg shadow-lg overflow-hidden border p-6">
                                <div className="animate-pulse flex flex-col gap-4">
                                    <div className="bg-muted h-48 w-full rounded-lg"></div>
                                    <div className="h-4 bg-muted rounded w-1/3"></div>
                                    <div className="h-6 bg-muted rounded w-full"></div>
                                    <div className="h-4 bg-muted rounded w-1/4"></div>
                                    <div className="h-10 bg-muted rounded w-full"></div>
                                    <div className="h-8 bg-muted rounded w-1/2 mt-auto"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <>
                        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
                             <Button
                                variant={selectedCategoryId === 'all' ? 'default' : 'outline'}
                                onClick={() => setSelectedCategoryId('all')}
                                className="rounded-full"
                            >
                                All Categories
                            </Button>
                            {categories.map(category => (
                                <Button
                                    key={category.id}
                                    variant={selectedCategoryId === category.id ? 'default' : 'outline'}
                                    onClick={() => setSelectedCategoryId(category.id)}
                                    className="rounded-full"
                                >
                                    <Tag className="w-4 h-4 mr-2" /> {category.name}
                                </Button>
                            ))}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {filteredPosts.map((post, index) => (
                                <AnimateOnScroll key={post.id} delay={index * 100} className="h-full">
                                    <div
                                        className="bg-card rounded-lg shadow-lg overflow-hidden h-full flex flex-col"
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
                         {filteredPosts.length === 0 && !isLoading && (
                            <div className="text-center col-span-full py-16">
                                <p className="text-muted-foreground text-lg">No posts found in this category.</p>
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}
