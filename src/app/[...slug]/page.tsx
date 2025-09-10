
import { menuData, type MenuItem } from "@/lib/menu-data";
import { slugify } from "@/lib/utils";
import { Construction } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import React from "react";

function findTitle(slug: string[]): string | null {
  let currentLevel = menuData.menu;
  let title: string | null = null;

  for (const segment of slug) {
    const foundItem = currentLevel.find(item => {
      const key = Object.keys(item)[0];
      return slugify(key) === segment;
    });

    if (foundItem) {
      const key = Object.keys(foundItem)[0];
      title = key;
      const value = foundItem[key];
      if (Array.isArray(value)) {
        currentLevel = value;
      } else {
        break; 
      }
    } else {
      return null;
    }
  }

  return title;
}

export default async function DynamicPage({ params }: { params: { slug: string[] } }) {
  const { slug } = params;
  const title = findTitle(slug);

  if (!title) {
    notFound();
  }

  return (
    <div className="bg-background text-foreground">
       <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-white">
        <Image
          src={`https://picsum.photos/seed/${slug.join('-')}/1920/1080`}
          alt={`Image for ${title}`}
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint="abstract texture"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-primary/40 -z-10" />
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold drop-shadow-lg">
            {title}
          </h1>
        </div>
      </section>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-card p-8 rounded-lg shadow-md min-h-[40vh] flex flex-col justify-center items-center text-center">
            <Construction className="h-16 w-16 text-primary mb-6" />
            <h2 className="text-3xl font-headline font-bold text-primary mb-2">Page Under Construction</h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
                Thank you for your interest in the <span className="font-semibold text-foreground">{title}</span> page. Our team is currently developing this section to bring you an engaging and informative experience.
            </p>
            <p className="text-muted-foreground text-sm mt-4">
              Path: `/{slug.join('/')}`
            </p>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const paths: { slug: string[] }[] = [];

  function recurse(items: MenuItem[], basePath: string[] = []) {
    for (const item of items) {
      const key = Object.keys(item)[0];
      const value = item[key];
      const newPath = [...basePath, slugify(key)];
      paths.push({ slug: newPath });

      if (Array.isArray(value)) {
        recurse(value, newPath);
      }
    }
  }

  recurse(menuData.menu);
  
  return paths;
}
