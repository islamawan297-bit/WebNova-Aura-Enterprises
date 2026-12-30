import Link from "next/link";
import { AGENCY_NAME, NAV_ITEMS, SERVICES } from "@/lib/data";
import { getPublicSiteSettings } from "@/lib/supabase/public-data";
import {
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WebNovaLogo,
} from "@/components/ui/Icons";

export async function Footer() {
  const settings = await getPublicSiteSettings();

  return (
    <footer className="border-t border-white/10 bg-[#080B14]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
            >
              <WebNovaLogo className="h-9 w-9 shrink-0" />
              <span className="text-base font-bold tracking-tight text-[#F8FAFC]">
                {AGENCY_NAME}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              A modern web engineering and digital design agency crafting fast,
              accessible, and scalable web experiences with Next.js and
              TypeScript.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#F8FAFC] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#F8FAFC] uppercase">
              Services
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#F8FAFC] uppercase">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[#A1A1AA]">
              <li className="flex items-start gap-2.5">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <span>{settings.contactEmail}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{settings.contactPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <span>{settings.contactLocation}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>
            © 2026 {AGENCY_NAME}. Demonstration Agency Website.
          </p>
          <p className="text-[#A1A1AA]/80">
            Built with Next.js App Router, TypeScript &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
