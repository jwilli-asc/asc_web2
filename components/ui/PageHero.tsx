import { Button } from "./Button";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  cta?: { label: string; href: string };
};

export function PageHero({ title, subtitle, cta }: PageHeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-brand-blue to-brand-dark py-24 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-5xl md:text-6xl font-heading text-white">{title}</h1>
        {subtitle && (
          <p className="mt-6 text-lg text-white/80 font-body max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        {cta && (
          <div className="mt-8">
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        )}
      </div>
    </section>
  );
}
