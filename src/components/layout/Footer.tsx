import Link from "next/link";
import { Mail } from "lucide-react";
import { MuisLogo } from "@/components/ui/MuisLogo";
import { siteConfig } from "@/data/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/events/upcoming", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const getInvolvedLinks = [
  { href: "/get-involved/member", label: "Membership" },
  { href: "/get-involved/volunteer", label: "Volunteering" },
  { href: "/contact", label: "Donations" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: siteConfig.constitutionUrl, label: "Constitution" },
];

export function Footer() {
  return (
    <footer className="bg-muis-navy text-white" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <MuisLogo className="h-10 w-10 text-muis-gold" />
              <span className="font-semibold">{siteConfig.shortName}</span>
            </div>
            <p className="caption text-white/70">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muis-gold">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-muis-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muis-gold">
              Get Involved
            </h3>
            <ul className="space-y-2">
              {getInvolvedLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-muis-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muis-gold">
              Connect
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-muis-gold"
                >
                  <span className="flex h-4 w-4 items-center justify-center text-xs font-bold" aria-hidden>@</span>
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-muis-gold"
                >
                  <span className="flex h-4 w-4 items-center justify-center text-xs font-bold" aria-hidden>f</span>
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.email}
                  className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-muis-gold"
                >
                  <Mail className="h-4 w-4" />
                  Email Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="caption text-white/60">{siteConfig.copyright}</p>
          <ul className="flex flex-wrap gap-4">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="caption text-white/60 transition-colors hover:text-muis-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
