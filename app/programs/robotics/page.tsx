import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { programs } from "@/lib/data/programs";

export const metadata: Metadata = {
  title: "Robotics | Austin STEM Center",
  description:
    "FRC, FTC, FLL robotics teams and student leadership at Austin STEM Center.",
};

const program = programs.find((p) => p.id === "robotics")!;

export default function RoboticsPage() {
  return (
    <>
      <PageHero
        title="Robotics"
        subtitle={program.description}
      />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title="Our Teams"
            subtitle="Competitive robotics programs for students of all ages and skill levels."
          />
          <div className="space-y-8 mt-8">
            {program.subprograms?.map((sub, i) => (
              <ScrollReveal key={sub.name} delay={i * 0.1}>
                <div className="p-8 rounded-2xl border border-gray-200 hover:border-prog-purple/30 hover:shadow-md transition-all">
                  <h3 className="text-2xl font-heading text-brand-dark">
                    {sub.name}
                  </h3>
                  <div className="mt-2 h-1 w-12 bg-prog-purple rounded" />
                  <p className="mt-4 font-body text-brand-dark/70 leading-relaxed">
                    {sub.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-brand-cream text-center">
        <SectionHeading
          title="Join a Team"
          subtitle="Interested in joining one of our robotics teams? Reach out to learn more."
        />
        <Button href="/contact" size="lg">
          Get Started
        </Button>
      </section>
    </>
  );
}
