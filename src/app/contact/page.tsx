import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPageMetadata } from "@/lib/metadata";
import {
  getPublicPageContent,
  getPublicServices,
  getPublicSiteSettings,
} from "@/lib/supabase/public-data";
import { AGENCY_NAME } from "@/lib/data";

type ContactPageProps = {
  searchParams: Promise<{ service?: string | string[] }>;
};

const fallbackMetadata: Metadata = {
  title: "Contact",
  description: `Contact ${AGENCY_NAME} to discuss your business website, landing page, e-commerce storefront, or redesign project.`,
  openGraph: {
    title: `Contact | ${AGENCY_NAME}`,
    description:
      "Start a conversation about your next web development project with WebNova Aura Enterprises.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("contact", fallbackMetadata);
}

export default function ContactPage(props: ContactPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#A1A1AA] sm:px-6 sm:py-24 lg:px-8">
          Loading contact page...
        </div>
      }
    >
      <ContactPageContent searchParams={props.searchParams} />
    </Suspense>
  );
}

async function ContactPageContent({ searchParams }: ContactPageProps) {
  const [{ service }, settings, content, services] = await Promise.all([
    searchParams,
    getPublicSiteSettings(),
    getPublicPageContent("contact"),
    getPublicServices(),
  ]);
  const selectedService = Array.isArray(service) ? service[0] : service;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow={content?.heroEyebrow || "Contact"}
        title={content?.heroTitle || "Let’s Discuss Your Next Web Project"}
        description={content?.heroSubtitle || "Use the enquiry form below to outline your goals, or review the demonstration contact details alongside it."}
        headingAs="h1"
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <ContactForm
            key={selectedService ?? "none"}
            services={services.flatMap((item) =>
              item.slug ? [{ slug: item.slug, title: item.title }] : []
            )}
            selectedService={selectedService ?? null}
          />
        </div>

        {/* Demo Contact Details Column */}
        <aside className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#101525] p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
              DEMO CONTACT INFORMATION
            </div>

            <h2 className="mt-4 text-xl font-bold text-[#F8FAFC]">
              {AGENCY_NAME}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              The details below are clearly marked placeholder contact entries
              for demonstration purposes.
            </p>

            <ul className="mt-6 flex flex-col gap-5 border-t border-white/10 pt-6">
              <li className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080B14] text-[#8B5CF6]">
                  <MailIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
                    Email (Demo)
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">
                    {settings.contactEmail}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080B14] text-[#38BDF8]">
                  <PhoneIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
                    Phone (Demo)
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">
                    {settings.contactPhone}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080B14] text-[#8B5CF6]">
                  <MapPinIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
                    Location (Demo)
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">
                    {settings.contactLocation}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101525]/70 p-6">
            <h3 className="text-base font-semibold text-[#F8FAFC]">
              What Happens Next?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              After server-side validation, your enquiry is saved for review by
              the admin team.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
