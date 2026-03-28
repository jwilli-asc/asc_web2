import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { programs } from "@/lib/data/programs";

export const metadata: Metadata = {
  title: "Programs | Austin STEM Center",
  description:
    "Explore ASC's programs: Youth Programming, Summer Camps, Workforce Development, Robotics, and Professional Development.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Our Programs"
        subtitle="From youth enrichment to workforce development, we meet learners where they are."
      />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, i) => (
              <ScrollReveal key={program.id} delay={i * 0.1}>
                <Card
                  title={program.name}
                  description={program.description}
                  image={program.image}
                  href={`/programs/${program.slug}`}
                  cta={program.cta.label}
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
