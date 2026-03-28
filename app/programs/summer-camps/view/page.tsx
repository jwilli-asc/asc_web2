import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "View Camps | Austin STEM Center",
  description: "Browse summer camp offerings at Austin STEM Center.",
};

export default function ViewCampsPage() {
  return (
    <>
      <PageHero
        title="View Camps"
        subtitle="Browse our upcoming summer camp offerings."
      />
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-body text-brand-dark/60 text-lg">
            Camp listings will be published here as they become available.
            Check back soon for our upcoming season!
          </p>
          <div className="mt-8">
            <Button href="/contact">Contact Us for Details</Button>
          </div>
        </div>
      </section>
    </>
  );
}
