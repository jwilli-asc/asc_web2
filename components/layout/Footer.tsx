import Link from "next/link";
import { SITE, NAV_LINKS, SOCIALS } from "@/lib/constants";

const programLinks =
  NAV_LINKS.find((l) => l.label === "Programs")?.children ?? [];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Facilities", href: "/facilities" },
  { label: "Programs", href: "/programs" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading text-white mb-4">
              {SITE.name}
            </h3>
            <p className="text-white/60 font-body text-sm leading-relaxed mb-4">
              {SITE.mission}
            </p>
            <p className="text-white/60 font-ui text-sm">{SITE.address}</p>
            <p className="mt-1 text-white/60 font-ui text-sm">
              <a href={`tel:${SITE.phone}`} className="hover:text-brand-gold transition-colors">
                {SITE.phone}
              </a>
            </p>
            <p className="mt-1 text-white/60 font-ui text-sm">
              <a href={`mailto:${SITE.email}`} className="hover:text-brand-gold transition-colors">
                {SITE.email}
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-brand-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 font-ui text-sm hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading text-lg text-brand-gold mb-4">
              Programs
            </h4>
            <ul className="space-y-2">
              {programLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 font-ui text-sm hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-heading text-lg text-brand-gold mb-4">
              Connect
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {Object.entries(SOCIALS).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 font-ui text-sm hover:text-brand-gold transition-colors capitalize"
                >
                  {platform === "x" ? "X" : platform}
                </a>
              ))}
            </div>
            <a
              href={SOCIALS.google}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 px-4 py-2 border border-brand-gold text-brand-gold font-ui text-sm rounded-lg hover:bg-brand-gold hover:text-brand-dark transition-colors"
            >
              Leave Us a Google Review
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20 text-center text-white/40 font-ui text-sm">
          &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
