"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-300 ${
          mobileOpen
            ? "bg-[#0A0A0A] border-b border-white/10"
            : scrolled
            ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <Logo />

          {/* Desktop Nav */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-3 lg:flex xl:gap-5"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href + "/"));
              const isFeatured = link.href === "/winter-courses";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap text-[13.5px] font-medium transition-colors duration-200 ${
                    isFeatured
                      ? isActive
                        ? "rounded-full bg-[#F2551D] px-3 py-1 font-bold text-[#0A0A0A]"
                        : "rounded-full border border-[#F2551D]/60 bg-[#F2551D]/15 px-3 py-1 font-semibold text-[#F2551D] hover:bg-[#F2551D] hover:text-[#0A0A0A]"
                      : isActive
                      ? "text-[#F2551D]"
                      : "text-white/90 hover:text-[#F2551D]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.contact.whatsappDefaultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lift btn-sport hidden items-center gap-1.5 rounded-lg border border-white/75 px-4 py-1.5 text-[13px] font-semibold text-white hover:border-[#F2551D] hover:bg-[#F2551D] hover:text-[#0A0A0A] sm:inline-flex"
            >
              <span>Book</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0A0A0A]/60 text-white transition-colors hover:border-[#F2551D] hover:text-[#F2551D] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-screen Dark Menu (rendered outside <header> so backdrop-blur never traps fixed positioning) */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[60] flex h-[100dvh] w-full flex-col justify-between overflow-y-auto overscroll-contain bg-[#0A0A0A] px-6 pb-8 pt-24 lg:hidden"
        >
          <nav aria-label="Mobile navigation links" className="flex flex-col gap-1.5">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`font-heading py-1.5 text-2xl font-black tracking-tight transition-colors sm:text-3xl ${
                pathname === "/" ? "text-[#F2551D]" : "text-white hover:text-[#F2551D]"
              }`}
            >
              Home
            </Link>
            {siteConfig.navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href + "/"));
              const isFeatured = link.href === "/winter-courses";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={
                    isFeatured
                      ? `font-heading my-1 inline-flex w-fit items-center rounded-full px-4 py-1.5 text-xl font-black tracking-tight transition-colors sm:text-2xl ${
                          isActive
                            ? "bg-[#F2551D] text-[#0A0A0A]"
                            : "border border-[#F2551D]/60 bg-[#F2551D]/15 text-[#F2551D] hover:bg-[#F2551D] hover:text-[#0A0A0A]"
                        }`
                      : `font-heading py-1.5 text-2xl font-black tracking-tight transition-colors sm:text-3xl ${
                          isActive
                            ? "text-[#F2551D]"
                            : "text-white hover:text-[#F2551D]"
                        }`
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6">
            <a
              href={siteConfig.contact.telHref}
              className="inline-flex items-center gap-3 text-lg font-semibold text-white hover:text-[#F2551D]"
            >
              <Phone className="h-5 w-5 text-[#F2551D]" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href={siteConfig.contact.whatsappDefaultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-base font-bold text-[#053D1D]"
            >
              <span>Book on WhatsApp</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
