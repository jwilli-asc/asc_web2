import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { programs } from "@/lib/data/programs";

export const metadata: Metadata = {
  title: "Youth Programming | Austin STEM Center",
  description:
    "After school programs, homeschool enrichment, skill tracks, and field trips at Austin STEM Center.",
};

const program = programs.find((p) => p.id === "youth-programming")!;

export default function YouthProgrammingPage() {
  return (
    <>
      <PageHero
        title="Youth Programming"
        subtitle={program.description}
      />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-5xl space-y-16">
          {program.subprograms?.map((sub, i) => (
            <ScrollReveal key={sub.name} delay={i * 0.1}>
              <div className="p-8 rounded-2xl border border-gray-200 hover:border-prog-teal/30 hover:shadow-md transition-all">
                <h3 className="text-2xl font-heading text-brand-dark">
                  {sub.name}
                </h3>
                <div className="mt-2 h-1 w-12 bg-prog-teal rounded" />
                <p className="mt-4 font-body text-brand-dark/70 leading-relaxed">
                  {sub.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 bg-brand-cream text-center">
        <SectionHeading
          title="Ready to Get Started?"
          subtitle="Register your student for one of our youth programs."
        />
        <Button href="/contact" size="lg">
          Register Now
        </Button>
      </section>
    </>
  );
}
