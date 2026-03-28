import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Register for Camps | Austin STEM Center",
  description: "Register for summer camps at Austin STEM Center.",
};

export default function RegisterCampsPage() {
  return (
    <>
      <PageHero
        title="Register for Camps"
        subtitle="Secure your spot in one of our hands-on summer camp experiences."
      />
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-body text-brand-dark/60 text-lg">
            Registration will open soon. Contact us or check back for updates.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/programs/summer-camps/view" variant="secondary">
              View Available Camps
            </Button>
            <Button href="/contact">Contact Us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
