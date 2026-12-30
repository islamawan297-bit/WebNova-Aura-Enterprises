"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AGENCY_NAME, NAV_ITEMS } from "@/lib/data";
import { LinkButton } from "@/components/ui/Button";
import { CloseIcon, MenuIcon, WebNovaLogo } from "@/components/ui/Icons";

export function Header() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileMenuOpen = openPathname === pathname;

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B14]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
        >
          <WebNovaLogo className="h-9 w-9 shrink-0" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight text-[#F8FAFC] sm:text-base">
              {AGENCY_NAME}
            </span>
            <span className="text-[11px] font-medium tracking-wider text-[#38BDF8] uppercase">
              Digital Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                  isActive
                    ? "bg-[#8B5CF6]/15 text-[#F8FAFC]"
                    : "text-[#A1A1AA] hover:bg-white/5 hover:text-[#F8FAFC]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LinkButton href="/contact" size="sm">
            Get a Quote
          </LinkButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() =>
            setOpenPathname((prev) => (prev === pathname ? null : pathname))
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#101525] text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] lg:hidden"
        >
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#080B14]/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpenPathname(null)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                    isActive
                      ? "bg-[#8B5CF6]/15 text-[#F8FAFC] border border-[#8B5CF6]/30"
                      : "text-[#A1A1AA] hover:bg-white/5 hover:text-[#F8FAFC]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-white/10">
              <LinkButton href="/contact" size="md" className="w-full">
                Get a Quote
              </LinkButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
