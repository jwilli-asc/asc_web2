import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Summer Camps | Austin STEM Center",
  description:
    "Immersive, multi-day STEM camp experiences at Austin STEM Center.",
};

const experiences = [
  "Project-based learning using actual tools and materials",
  "Exposure to engineering, fabrication, design, and technology",
  "Iterative learning through testing ideas and experimentation",
  "A supportive environment valuing curiosity and creativity",
];

export default function SummerCampsPage() {
  return (
    <>
      <PageHero
        title="Summer Camps"
        subtitle="Immersive, multi-day experiences that give students the time and space to explore, build, and create."
      />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="What Campers Experience" />
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            {experiences.map((exp, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="flex items-start gap-4 p-6 bg-brand-cream rounded-xl">
                  <span className="text-prog-teal text-xl mt-0.5">&#10003;</span>
                  <p className="font-body text-brand-dark/70">{exp}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-brand-cream text-center">
        <SectionHeading
          title="Ready to Sign Up?"
          subtitle="Browse our camp offerings or register directly."
        />
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/programs/summer-camps/view" variant="secondary">
            View Camps
          </Button>
          <Button href="/programs/summer-camps/register">
            Register for Camps
          </Button>
        </div>
      </section>
    </>
  );
}
