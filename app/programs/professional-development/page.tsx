import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Professional Development | Austin STEM Center",
  description:
    "Hands-on professional development workshops for educators, corporate teams, and organizations.",
};

const features = [
  {
    title: "Interactive, Hands-On Sessions",
    description:
      "Training that connects theory to practice using real tools and technologies.",
  },
  {
    title: "Customized Experiences",
    description:
      "Experiences tailored to educators, teams, or industry partners based on your goals.",
  },
  {
    title: "Cross-Disciplinary Learning",
    description:
      "Explore how learning, making, and innovation intersect across STEM disciplines.",
  },
  {
    title: "For Educators & Organizations",
    description:
      "Build practical skills, improve problem-solving, and gain confidence with modern tools.",
  },
];

export default function ProfessionalDevelopmentPage() {
  return (
    <>
      <PageHero
        title="Professional Development"
        subtitle="Interactive, hands-on workshops for educators, corporate teams, and organizations looking to build practical skills."
      />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="grid sm:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 0.1}>
                <div className="p-8 rounded-2xl border border-gray-200 hover:border-brand-blue/30 hover:shadow-md transition-all h-full">
                  <h3 className="text-xl font-heading text-brand-dark">
                    {feature.title}
                  </h3>
                  <div className="mt-2 h-1 w-12 bg-brand-blue rounded" />
                  <p className="mt-4 font-body text-brand-dark/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-brand-cream text-center">
        <SectionHeading
          title="Interested in Professional Development?"
          subtitle="Contact us to discuss custom workshops for your team or organization."
        />
        <Button href="/contact" size="lg">
          Inquire Now
        </Button>
      </section>
    </>
  );
}
