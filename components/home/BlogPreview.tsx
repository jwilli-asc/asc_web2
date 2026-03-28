"use client";

import { blogPosts } from "@/lib/data/blog";
import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function BlogPreview() {
  return (
    <section className="py-16 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header row */}
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-3xl sm:text-4xl font-heading text-brand-dark">
            From the Blog
          </h2>
          <Link
            href="/blog"
            className="text-brand-blue font-ui font-medium hover:text-brand-red transition-colors"
          >
            View All &rarr;
          </Link>
        </div>

        {/* Horizontal scroll container */}
        <div className="relative">
          <div
            className="flex gap-6 overflow-x-auto pb-4"
            style={{
              scrollSnapType: "x proximity",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {blogPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 0.1} direction="right">
                <Link
                  href={`/blog/${post.slug}`}
                  className="block w-[280px] shrink-0 group"
                  style={{ scrollSnapAlign: "start" }}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-brand-dark/5 mb-3">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {/* Title */}
                  <h3 className="font-heading text-lg text-brand-dark group-hover:text-brand-blue transition-colors leading-snug">
                    {post.title}
                  </h3>
                  {/* Read link */}
                  <p className="mt-2 text-sm font-ui text-brand-red font-medium">
                    Read &rarr;
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Right fade gradient */}
          <div
            className="absolute top-0 right-0 w-16 h-full pointer-events-none hidden sm:block"
            style={{
              background:
                "linear-gradient(to left, rgb(255 255 255) 0%, rgb(255 255 255 / 0) 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
