import type { Metadata } from "next";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getPublicPageContent,
  getPublicPortfolioProjects,
  getPublicServices,
  getPublicSiteSettings,
} from "@/lib/supabase/public-data";
import { getPageMetadata } from "@/lib/metadata";
import { AGENCY_NAME, PROCESS_STEPS } from "@/lib/data";

const fallbackMetadata: Metadata = {
  title: "Transforming Ideas Into Powerful Digital Experiences",
  description:
    "WebNova Aura Enterprises crafts high-performance business websites, landing pages, and e-commerce platforms with Next.js, TypeScript, and modern UI engineering.",
  openGraph: {
    title: `${AGENCY_NAME} | Transforming Ideas Into Powerful Digital Experiences`,
    description:
      "Modern web design and full-stack development agency building fast, accessible digital products.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("home", fallbackMetadata);
}

export default async function HomePage() {
  const [settings, homeContent, services, projects] = await Promise.all([
    getPublicSiteSettings(),
    getPublicPageContent("home"),
    getPublicServices(),
    getPublicPortfolioProjects(),
  ]);

  const heroEyebrow = homeContent?.heroEyebrow || settings.siteName || AGENCY_NAME;
  const heroTitle =
    homeContent?.heroTitle.trim() ||
    "Transforming Ideas Into Powerful Digital Experiences.";
  const heroTitleWords = heroTitle.trim().split(/\s+/);
  const heroTitleLead = heroTitleWords.slice(0, -3).join(" ");
  const heroTitleAccent = heroTitleWords.slice(-3).join(" ");
  const heroSubtitle =
    homeContent?.heroSubtitle ||
    "We design and engineer fast, accessible, and conversion-ready websites for ambitious businesses. Every interface is built on modern Next.js and TypeScript architecture with precision visual craft.";
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#080B14] bg-grid-aura">
        {/* Ambient Aura Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-[#8B5CF6]/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-80 w-96 rounded-full bg-[#38BDF8]/15 blur-[120px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#101525]/90 px-4 py-1.5 text-xs font-medium text-[#C4B5FD]">
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                <span>{heroEyebrow}</span>
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                {heroTitleLead && `${heroTitleLead} `}
                <span className="text-gradient-aura">
                  {heroTitleAccent}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <LinkButton href="/contact" size="lg">
                  <span>Get a Quote</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </LinkButton>
                <LinkButton href="/portfolio" variant="secondary" size="lg">
                  <span>Explore Our Work</span>
                </LinkButton>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-[#A1A1AA]">
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-[#38BDF8]" />
                  <span>Next.js App Router &amp; TypeScript</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-[#38BDF8]" />
                  <span>Accessible &amp; Responsive UI</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-[#38BDF8]" />
                  <span>SEO-Ready Architecture</span>
                </li>
              </ul>
            </div>

            {/* Hero Architectural Visual Card */}
            <div className="lg:col-span-5">
              <div className="glass-panel relative rounded-2xl p-6 shadow-[0_24px_80px_-20px_rgba(139,92,246,0.3)]">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    architecture.tsx
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-4">
                  <div className="rounded-xl border border-white/10 bg-[#080B14]/80 p-4">
                    <p className="text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
                      Design &amp; Engineering System
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#F8FAFC]">
                      Modular components, clean semantics, and predictable state.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#8B5CF6]/25 bg-[#080B14]/80 p-4">
                      <p className="text-xs text-[#A1A1AA]">UI Foundation</p>
                      <p className="mt-1 text-base font-semibold text-[#F8FAFC]">
                        Tailwind CSS
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#38BDF8]/25 bg-[#080B14]/80 p-4">
                      <p className="text-xs text-[#A1A1AA]">Type Safety</p>
                      <p className="mt-1 text-base font-semibold text-[#F8FAFC]">
                        Strict TS
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-gradient-to-r from-[#8B5CF6]/15 to-[#38BDF8]/15 p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#F8FAFC]">
                        Responsive Breakpoints
                      </span>
                      <span className="font-mono text-[#38BDF8]">
                        375px → 1440px+
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Web Solutions Built for Modern Businesses"
          description="From focused campaign landing pages to full multi-page business platforms and digital storefronts."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} compact />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <LinkButton href="/services" variant="secondary" size="md">
            <span>View All Services &amp; Deliverables</span>
            <ArrowRightIcon className="h-4 w-4 text-[#38BDF8]" />
          </LinkButton>
        </div>
      </section>

      {/* Featured Demo Projects */}
      <section className="border-y border-white/10 bg-[#101525]/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Concept Showcase"
            title="Featured Demonstration Concepts"
            description="Explore original interface concepts demonstrating our layout craft, component architecture, and responsive design standards."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <PortfolioCard key={project.id} project={project} compact />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <LinkButton href="/portfolio" variant="secondary" size="md">
              <span>Explore Full Portfolio Concepts</span>
              <ArrowRightIcon className="h-4 w-4 text-[#38BDF8]" />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Working Process Overview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How We Work"
          title="A Structured Six-Stage Workflow"
          description="Every project follows a transparent engineering lifecycle from initial discovery through verified delivery."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/10 bg-[#101525] p-6 transition-colors hover:border-[#8B5CF6]/40"
            >
              <span className="font-mono text-sm font-bold text-[#38BDF8]">
                {item.step}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <LinkButton href="/process" variant="secondary" size="md">
            <span>View Detailed Process &amp; FAQ</span>
            <ArrowRightIcon className="h-4 w-4 text-[#38BDF8]" />
          </LinkButton>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#8B5CF6]/30 bg-gradient-to-br from-[#101525] via-[#131A2E] to-[#0D1322] p-8 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#8B5CF6]/20 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                Ready to Build a Stronger Digital Presence?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                Share your goals and timeline with {AGENCY_NAME}. We will help
                you scope the right architecture for your next website.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/contact" size="lg">
                <span>Get a Quote</span>
                <ArrowRightIcon className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/services" variant="secondary" size="lg">
                <span>Compare Services</span>
              </LinkButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
