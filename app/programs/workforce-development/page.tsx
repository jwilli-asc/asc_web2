import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { programs } from "@/lib/data/programs";

export const metadata: Metadata = {
  title: "Workforce Development | Austin STEM Center",
  description:
    "Manufacturing pathways, certifications, internships, and apprenticeships at Austin STEM Center.",
};

const program = programs.find((p) => p.id === "workforce-development")!;

const experiences = [
  "Hands-on training with industry-relevant equipment",
  "Exposure to real manufacturing and technical workflows",
  "Skill development aligned with workforce needs",
  "A bridge between education and employment",
];

export default function WorkforceDevelopmentPage() {
  return (
    <>
      <PageHero
        title="Workforce Development"
        subtitle="Practical, real-world training that builds confidence, capability, and connection to modern tools and processes."
      />

      {/* Overview */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <p className="font-body text-lg text-brand-dark/80 leading-relaxed text-center">
              Our workforce development programs target high school students and
              young adults eager to explore careers in robotics, automation,
              advanced manufacturing, and other technical fields. Through
              hands-on learning, practical skill development, and exposure to
              in-demand technologies, participants build foundational technical
              skills and identify career pathways.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* What Participants Experience */}
      <section className="py-16 px-6 bg-brand-cream">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="What Participants Experience" />
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            {experiences.map((exp, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="flex items-start gap-4 p-6 bg-white rounded-xl">
                  <span className="text-prog-teal text-xl mt-0.5">&#10003;</span>
                  <p className="font-body text-brand-dark/70">{exp}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-programs */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-5xl space-y-16">
          {program.subprograms?.map((sub, i) => (
            <ScrollReveal key={sub.name} delay={i * 0.1}>
              <div className="p-8 rounded-2xl border border-gray-200 hover:border-brand-blue/30 hover:shadow-md transition-all">
                <h3 className="text-2xl font-heading text-brand-dark">
                  {sub.name}
                </h3>
                <div className="mt-2 h-1 w-12 bg-brand-blue rounded" />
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
          title="Interested in Scheduling an Experience?"
          subtitle="Connect with us to learn more about our workforce development programs."
        />
        <Button href="/contact" size="lg">
          Contact Us
        </Button>
      </section>
    </>
  );
}
