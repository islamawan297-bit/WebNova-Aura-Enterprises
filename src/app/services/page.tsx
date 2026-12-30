import type { Metadata } from "next";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPageMetadata } from "@/lib/metadata";
import { getPublicPageContent, getPublicServices } from "@/lib/supabase/public-data";
import { AGENCY_NAME } from "@/lib/data";

const fallbackMetadata: Metadata = {
  title: "Services",
  description: `Explore web development services offered by ${AGENCY_NAME}: Business Website Development, Landing Page Development, E-commerce Website Development, and Website Redesign & Maintenance.`,
  openGraph: {
    title: `Services | ${AGENCY_NAME}`,
    description:
      "Structured web development services tailored for clarity, speed, and long-term maintainability.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("services", fallbackMetadata);
}

export default async function ServicesPage() {
  const [services, content] = await Promise.all([
    getPublicServices(),
    getPublicPageContent("services"),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow={content?.heroEyebrow || "Our Services"}
        title={content?.heroTitle || "Focused Web Engineering Capabilities"}
        description={content?.heroSubtitle || "Each engagement is scoped around clear deliverables, responsive precision, and maintainable modern code."}
        headingAs="h1"
      />

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="mt-20 rounded-3xl border border-[#8B5CF6]/30 bg-[#101525] p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          Not Sure Which Service Fits Your Scope?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          Tell us what you are planning to build or improve, and we will help
          map out the right technical approach and deliverables.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href="/contact" size="lg">
            <span>Request a Custom Quote</span>
            <ArrowRightIcon className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="/process" variant="secondary" size="lg">
            <span>See How We Work</span>
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
