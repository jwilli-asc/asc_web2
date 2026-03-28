import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/ui/ContactForm";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | Austin STEM Center",
  description: "Get in touch with Austin STEM Center.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="text-3xl font-heading text-brand-dark mb-8">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Contact info + map */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-heading text-brand-dark mb-8">
                Get in Touch
              </h2>
              <div className="space-y-4 font-ui">
                <div className="flex items-start gap-4">
                  <span className="text-brand-red text-xl">📍</span>
                  <div>
                    <p className="font-semibold text-brand-dark">Address</p>
                    <a
                      href={SITE.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-dark/70 hover:text-brand-blue transition-colors"
                    >
                      {SITE.address}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-brand-red text-xl">📞</span>
                  <div>
                    <p className="font-semibold text-brand-dark">Phone</p>
                    <a
                      href={`tel:${SITE.phone}`}
                      className="text-brand-dark/70 hover:text-brand-blue transition-colors"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-brand-red text-xl">📧</span>
                  <div>
                    <p className="font-semibold text-brand-dark">Email</p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-brand-dark/70 hover:text-brand-blue transition-colors"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-brand-cream border-2 border-dashed border-brand-gold/30 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">🗺️</div>
                <p className="text-brand-dark/60 font-ui text-sm">
                  Google Maps Embed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
