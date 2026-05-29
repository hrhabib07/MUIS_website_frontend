"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MuisLogo } from "@/components/ui/MuisLogo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#mission-vision", label: "Our Story" },
  { href: "/activities", label: "Our Activities" },
  {
    label: "Events",
    children: [
      { href: "/events/upcoming", label: "Upcoming" },
      { href: "/events/past", label: "Past" },
    ],
  },
  { href: "/blog", label: "Blog" },
  {
    label: "Get Involved",
    children: [
      { href: "/get-involved/member", label: "Become a Member" },
      { href: "/get-involved/volunteer", label: "Volunteer" },
      { href: "/get-involved/executive", label: "Executive Team" },
    ],
  },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const isAuthenticated = false;
  const isSolid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-40 transition-all duration-200 ease-in-out",
          isSolid
            ? "bg-muis-navy shadow-lg"
            : "bg-transparent",
        )}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="flex items-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold"
          >
            <MuisLogo className="h-10 w-10 shrink-0 text-muis-gold" />
            <span className="hidden max-w-[180px] text-sm font-semibold leading-tight sm:block lg:max-w-none lg:text-base">
              {siteConfig.name}
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.children ? (
                <li
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className="nav-link-underline flex items-center gap-1 px-3 py-2 text-sm font-medium text-white"
                    aria-expanded={openDropdown === link.label}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  <AnimatePresence>
                    {openDropdown === link.label && (
                      <motion.ul
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 min-w-[180px] rounded-lg bg-white py-2 shadow-xl"
                        role="menu"
                      >
                        {link.children.map((child) => (
                          <li key={child.href} role="none">
                            <Link
                              href={child.href}
                              role="menuitem"
                              className="block px-4 py-2 text-sm text-muis-navy hover:bg-muis-gold-soft"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href!}
                    className={cn(
                      "nav-link-underline relative block px-3 py-2 text-sm font-medium text-white",
                      pathname === link.href && "after:w-full",
                    )}
                  >
                    {link.label}
                    {pathname === link.href && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded bg-muis-gold" />
                    )}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            {isAuthenticated ? (
              <Button href="/dashboard" variant="secondary" size="sm">
                Dashboard
              </Button>
            ) : (
              <>
                <Button href="/login" variant="ghost" size="sm" className="text-white hover:bg-white/10">
                  Login
                </Button>
                <Button href="/register" variant="secondary" size="sm">
                  Register
                </Button>
              </>
            )}
          </div>

          <button
            className="rounded-lg p-2 text-white lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muis-gold"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-[var(--muis-navy-bg-trans)] lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="fixed top-0 right-0 z-50 flex h-full w-[min(320px,85vw)] flex-col bg-muis-navy p-6 lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-semibold text-white">{siteConfig.shortName}</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-2 text-white hover:bg-white/10"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) =>
                  link.children ? (
                    <li key={link.label}>
                      <span className="block px-2 py-2 text-xs font-semibold uppercase tracking-wider text-muis-gold">
                        {link.label}
                      </span>
                      <ul>
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-lg px-4 py-2 text-white hover:bg-white/10"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ) : (
                    <li key={link.href}>
                      <Link
                        href={link.href!}
                        className="block rounded-lg px-4 py-3 text-white hover:bg-white/10"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-8">
                {isAuthenticated ? (
                  <Button href="/dashboard" variant="secondary" className="w-full">
                    Dashboard
                  </Button>
                ) : (
                  <>
                    <Button href="/login" variant="outline" className="w-full border-white text-white hover:bg-white hover:text-muis-navy">
                      Login
                    </Button>
                    <Button href="/register" variant="secondary" className="w-full">
                      Register
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
