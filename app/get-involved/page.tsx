import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Get Involved | Austin STEM Center",
  description:
    "Support Austin STEM Center — enroll a student, volunteer, partner with us, or donate.",
};

const involvementOptions = [
  {
    title: "Join Our Newsletter",
    description:
      "Stay up to date with the latest ASC news, program announcements, events, and opportunities to get involved.",
    icon: "📬",
    cta: { label: "Sign Up", href: "/contact" },
  },
  {
    title: "Enroll a Student",
    description:
      "Register your student for after school programs, summer camps, field trips, skill tracks, and more.",
    icon: "🎓",
    cta: { label: "View Programs", href: "/programs" },
  },
  {
    title: "Volunteer or Mentor",
    description:
      "Share your skills, experience, and time with the next generation. Help students learn by doing alongside professionals in the field.",
    icon: "🤝",
    cta: { label: "Get Started", href: "/contact" },
  },
  {
    title: "Partner With Us",
    description:
      "Collaborate with ASC on workforce development, education initiatives, equipment sponsorships, and community programs.",
    icon: "🏢",
    cta: { label: "Explore Partnerships", href: "/contact" },
  },
  {
    title: "Sponsor or Donate",
    description:
      "Your contribution helps expand access to hands-on STEM learning for underserved communities. Every dollar makes a difference.",
    icon: "💛",
    cta: { label: "Donate Now", href: "/contact" },
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        title="Get Involved"
        subtitle="Join Austin's Hands-On Learning Community. There are many ways to support our mission."
      />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-5xl space-y-12">
          {involvementOptions.map((option, i) => (
            <ScrollReveal key={option.title} delay={i * 0.1}>
              <div className="flex flex-col sm:flex-row items-start gap-6 p-8 rounded-2xl border border-gray-200 hover:border-brand-gold/40 hover:shadow-lg transition-all">
                <div className="text-5xl flex-shrink-0">{option.icon}</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-heading text-brand-dark">
                    {option.title}
                  </h3>
                  <p className="mt-3 font-body text-brand-dark/70 leading-relaxed">
                    {option.description}
                  </p>
                  <div className="mt-4">
                    <Button href={option.cta.href} variant="outline">
                      {option.cta.label}
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 bg-brand-cream text-center">
        <SectionHeading
          title="Every Bit Counts"
          subtitle="Help us build the future of hands-on STEM learning in Austin."
        />
        <Button href="/contact" size="lg">
          Contact Us
        </Button>
      </section>
    </>
  );
}
