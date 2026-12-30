import type { Metadata } from "next";
import { FaqAccordion } from "@/components/process/FaqAccordion";
import { LinkButton } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPageMetadata } from "@/lib/metadata";
import { getPublicFaqs, getPublicPageContent } from "@/lib/supabase/public-data";
import { AGENCY_NAME, PROCESS_STEPS } from "@/lib/data";

const fallbackMetadata: Metadata = {
  title: "Process & FAQ",
  description: `Learn how ${AGENCY_NAME} takes projects from Discovery through Delivery, plus answers to common questions about timelines, revisions, content, maintenance, and quotations.`,
  openGraph: {
    title: `Process & FAQ | ${AGENCY_NAME}`,
    description:
      "A structured six-stage web development workflow and frequently asked questions.",
    type: "website",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("process", fallbackMetadata);
}

export default async function ProcessPage() {
  const [faqs, content] = await Promise.all([
    getPublicFaqs(),
    getPublicPageContent("process"),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow={content?.heroEyebrow || "Our Process"}
        title={content?.heroTitle || "From Discovery to Verified Delivery"}
        description={content?.heroSubtitle || "Every engagement follows a clear, six-stage workflow so you always know what is being built, reviewed, and verified."}
        headingAs="h1"
      />

      {/* 6-Stage Workflow */}
      <section aria-label="Project workflow stages" className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROCESS_STEPS.map((item) => (
          <article
            key={item.step}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101525] p-6 transition-colors hover:border-[#8B5CF6]/45 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 font-mono text-sm font-bold text-[#38BDF8]">
                  {item.step}
                </span>
                <span className="text-xs font-medium text-[#A1A1AA] uppercase">
                  Stage {item.step}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-semibold text-[#F8FAFC]">
                {item.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {item.description}
              </p>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
                Stage Outcome
              </p>
              <p className="mt-1 text-sm text-[#F8FAFC]/90">{item.outcome}</p>
            </div>
          </article>
        ))}
      </section>

      {/* FAQ Section */}
      <section className="mx-auto mt-24 max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Answers regarding project timelines, revisions, content preparation, ongoing maintenance, and how quotations are structured."
        />

        <div className="mt-12">
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-20 rounded-3xl border border-[#8B5CF6]/30 bg-[#101525] p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          Ready to Kick Off Discovery?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          Share your requirements and we will outline a clear plan and timeline
          for your project.
        </p>
        <div className="mt-7 flex justify-center">
          <LinkButton href="/contact" size="lg">
            <span>Get a Quote</span>
            <ArrowRightIcon className="h-4 w-4" />
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
