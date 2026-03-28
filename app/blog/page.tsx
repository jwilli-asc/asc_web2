import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { blogPosts } from "@/lib/data/blog";

export const metadata: Metadata = {
  title: "Blog | Austin STEM Center",
  description:
    "Practical insights, bold ideas, and behind-the-scenes stories from Austin STEM Center.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Practical insights, bold ideas, and behind-the-scenes stories from ASC's work with students, educators, and industry leaders."
      />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 0.1}>
                <Card
                  title={post.title}
                  description={post.excerpt}
                  image={post.image}
                  cta="Read More"
                  className="h-full"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
