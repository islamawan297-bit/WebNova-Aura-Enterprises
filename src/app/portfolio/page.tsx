import type { Metadata } from "next";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPageMetadata } from "@/lib/metadata";
import { getPublicPageContent, getPublicPortfolioProjects } from "@/lib/supabase/public-data";
import { AGENCY_NAME } from "@/lib/data";

const fallbackMetadata: Metadata = {
  title: "Portfolio",
  description: `Explore conceptual website demonstrations by ${AGENCY_NAME}, including Real Estate, E-commerce, and Business Agency concepts.`,
  openGraph: {
    title: `Portfolio | ${AGENCY_NAME}`,
    description:
      "Fictional demonstration concepts showcasing modern dark UI architecture and responsive web design.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("portfolio", fallbackMetadata);
}

export default async function PortfolioPage() {
  const [projects, content] = await Promise.all([
    getPublicPortfolioProjects(),
    getPublicPageContent("portfolio"),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow={content?.heroEyebrow || "Portfolio Concepts"}
        title={content?.heroTitle || "Demonstration Concepts & UI Architecture"}
        description={content?.heroSubtitle || "The projects below are fictional demonstration concepts created to showcase layout structure, visual hierarchy, and frontend engineering standards."}
        headingAs="h1"
      />

      <div className="mt-8 flex justify-center">
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#8B5CF6]/30 bg-[#101525] px-4 py-2 text-xs font-medium text-[#C4B5FD]">
          <span>
            Notice: All items below are labelled &ldquo;Demo Concept — Not a
            Client Project&rdquo;.
          </span>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {projects.map((project) => (
          <PortfolioCard key={project.id} project={project} />
        ))}
      </div>

      <section className="mt-20 rounded-3xl border border-white/10 bg-[#101525] p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          Have a Concept You Want to Bring to Life?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          We can design and build a tailored web experience around your brand,
          audience, and business goals.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href="/contact" size="lg">
            <span>Get a Quote</span>
            <ArrowRightIcon className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="/services" variant="secondary" size="lg">
            <span>Explore Services</span>
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
