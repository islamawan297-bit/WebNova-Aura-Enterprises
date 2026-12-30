import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPageMetadata } from "@/lib/metadata";
import { getPublicPageContent } from "@/lib/supabase/public-data";
import { AGENCY_NAME, CORE_VALUES } from "@/lib/data";

const fallbackMetadata: Metadata = {
  title: "About",
  description: `Learn about ${AGENCY_NAME}'s mission, engineering philosophy, and core values for building modern, accessible web applications.`,
  openGraph: {
    title: `About | ${AGENCY_NAME}`,
    description:
      "Modern web design and full-stack engineering focused on clarity, accessibility, and maintainable code.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("about", fallbackMetadata);
}

export default async function AboutPage() {
  const content = await getPublicPageContent("about");

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow={content?.heroEyebrow || "About The Agency"}
        title={content?.heroTitle || `Engineering Focused Digital Craft at ${AGENCY_NAME}`}
        description={content?.heroSubtitle || "We combine modern frontend architecture with intentional dark-mode visual design to help organizations present their work with clarity and confidence."}
        headingAs="h1"
      />

      {/* Mission & Approach */}
      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#101525] p-8">
          <span className="text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
            Our Mission
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC]">
            Purpose-Built Websites Without Unnecessary Complexity
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
            Many business websites struggle with cluttered layouts, slow page
            loads, or fragile templates that are difficult to maintain. Our
            mission is to deliver clean, reliable web platforms built on modern
            standards so your digital presence remains fast, legible, and
            adaptable as your goals evolve.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101525] p-8">
          <span className="text-xs font-semibold tracking-wider text-[#8B5CF6] uppercase">
            Our Approach
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC]">
            Design and Code Working as One System
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
            Rather than treating design and engineering as disconnected steps,
            we structure every page around reusable components, consistent
            spacing tokens, and clear content hierarchy. This ensures visual
            polish translates directly into clean, maintainable production code.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="mt-20">
        <SectionHeading
          eyebrow="Core Values"
          title="Principles That Guide Every Build"
          align="left"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((value, index) => (
            <div
              key={value.title}
              className="rounded-2xl border border-white/10 bg-[#101525] p-6 transition-colors hover:border-[#8B5CF6]/40"
            >
              <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[#F8FAFC]">
                {value.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Development Philosophy */}
      <section className="mt-20 rounded-3xl border border-white/10 bg-gradient-to-br from-[#101525] to-[#080B14] p-8 sm:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              Development Philosophy
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Maintainable Foundations First
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              Every project is built with strict TypeScript, semantic HTML
              landmarks, and responsive Tailwind CSS utilities. We prioritize
              predictable state management, accessible keyboard navigation, and
              clean separation between presentation components and future data
              integrations.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ul className="flex flex-col gap-3.5 rounded-2xl border border-white/10 bg-[#080B14]/80 p-6">
              {[
                "Semantic HTML & clear heading hierarchy",
                "Strict TypeScript across components & data",
                "Mobile-first responsive layout discipline",
                "Verified lint & production build checks",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#F8FAFC]"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 border-t border-white/10 pt-8">
          <LinkButton href="/services" size="md">
            <span>Explore Our Services</span>
            <ArrowRightIcon className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="/contact" variant="secondary" size="md">
            <span>Start a Conversation</span>
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
