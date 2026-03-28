"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import { SITE, NAV_LINKS, SOCIALS } from "@/lib/constants";

function ContactBar() {
  return (
    <div className="bg-brand-dark text-white/80 text-xs font-ui">
      <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <a href={`tel:${SITE.phone}`} className="hover:text-white transition-colors">
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors hidden sm:inline">
            {SITE.email}
          </a>
        </div>
        <div className="flex items-center gap-3">
          {Object.entries(SOCIALS)
            .filter(([key]) => ["facebook", "instagram", "x", "youtube"].includes(key))
            .map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-gold transition-colors capitalize"
              >
                {platform === "x" ? "X" : platform.charAt(0).toUpperCase() + platform.slice(1)}
              </a>
            ))}
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <ContactBar />
      <nav
        className={`bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logos/asc-horizontal.png"
              alt="Austin STEM Center"
              width={180}
              height={50}
              priority
              className="hidden md:block h-12 w-auto"
            />
            <Image
              src="/images/logos/asc-vertical.png"
              alt="Austin STEM Center"
              width={50}
              height={60}
              priority
              className="md:hidden h-12 w-auto"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() =>
                  link.children ? setOpenDropdown(link.label) : undefined
                }
                onMouseLeave={() => setOpenDropdown(null)}
                onFocus={() => {
                  if (link.children) {
                    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
                    setOpenDropdown(link.label);
                  }
                }}
                onBlur={() => {
                  if (link.children) {
                    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 150);
                  }
                }}
              >
                <Link
                  href={link.href}
                  className="text-brand-dark font-ui text-sm font-medium hover:text-brand-blue transition-colors py-2"
                  {...(link.children ? { "aria-haspopup": "true", "aria-expanded": openDropdown === link.label } : {})}
                >
                  {link.label}
                  {link.children && (
                    <span className="ml-1 text-[10px]">&#9662;</span>
                  )}
                </Link>
                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-0 w-60 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50" role="menu">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm font-ui text-brand-dark hover:bg-brand-cream hover:text-brand-blue transition-colors"
                        role="menuitem"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/get-involved"
              className="hidden sm:inline-block bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] text-white px-5 py-2.5 rounded-lg font-ui text-sm font-semibold hover:shadow-lg transition-shadow"
            >
              Get Involved
            </Link>
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6 text-brand-dark"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t bg-white px-6 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className="block py-2.5 text-brand-dark font-ui font-medium"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
                {link.children?.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    className="block py-2 pl-4 text-sm font-ui text-brand-dark/70"
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <Link
              href="/get-involved"
              className="block mt-4 text-center bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] text-white px-5 py-3 rounded-lg font-ui font-semibold sm:hidden"
              onClick={() => setMobileOpen(false)}
            >
              Get Involved
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
