import { CheckIcon } from "@/components/ui/Icons";
import type { PortfolioMockupVariant, PortfolioProject } from "@/types";

function ConceptMockup({
  variant,
  title,
}: {
  variant: PortfolioMockupVariant;
  title: string;
}) {
  if (variant === "real-estate") {
    return (
      <div
        role="img"
        aria-label={`Conceptual interface preview for ${title}`}
        className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080B14] p-4"
      >
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#8B5CF6]/20 blur-2xl" />
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
            <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
            <span className="ml-2 h-2 w-16 rounded-full bg-white/15" />
          </div>
          <span className="rounded-md bg-[#8B5CF6]/20 px-2 py-0.5 text-[10px] font-medium text-[#C4B5FD]">
            Residences
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-lg border border-white/10 bg-gradient-to-br from-[#101525] to-[#171E36] p-3">
            <div className="h-16 rounded-md bg-gradient-to-tr from-[#8B5CF6]/30 via-[#1E293B] to-[#38BDF8]/30" />
            <div className="mt-2.5 h-2.5 w-3/4 rounded bg-white/25" />
            <div className="mt-1.5 h-2 w-1/2 rounded bg-white/10" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex-1 rounded-lg border border-white/10 bg-[#101525] p-2">
              <div className="h-2 w-10 rounded bg-[#38BDF8]/50" />
              <div className="mt-2 h-2 w-full rounded bg-white/15" />
            </div>
            <div className="flex-1 rounded-lg border border-white/10 bg-[#101525] p-2">
              <div className="h-2 w-10 rounded bg-[#8B5CF6]/50" />
              <div className="mt-2 h-2 w-full rounded bg-white/15" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "ecommerce") {
    return (
      <div
        role="img"
        aria-label={`Conceptual interface preview for ${title}`}
        className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080B14] p-4"
      >
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-[#38BDF8]/20 blur-2xl" />
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="h-2.5 w-20 rounded-full bg-white/20" />
          <div className="flex items-center gap-2">
            <span className="h-2 w-8 rounded-full bg-white/10" />
            <span className="rounded-md bg-[#38BDF8]/20 px-2 py-0.5 text-[10px] font-medium text-[#38BDF8]">
              Bag (2)
            </span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="rounded-lg border border-white/10 bg-[#101525] p-2.5"
            >
              <div
                className={`h-16 rounded-md ${
                  idx === 1
                    ? "bg-gradient-to-br from-[#8B5CF6]/35 to-[#38BDF8]/30"
                    : "bg-white/5"
                }`}
              />
              <div className="mt-2 h-2 w-4/5 rounded bg-white/20" />
              <div className="mt-1.5 flex items-center justify-between">
                <span className="h-2 w-8 rounded bg-[#38BDF8]/50" />
                <span className="h-3 w-3 rounded-full bg-[#8B5CF6]/60" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Conceptual interface preview for ${title}`}
      className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080B14] p-4"
    >
      <div className="absolute right-6 top-6 h-28 w-28 rounded-full bg-[#8B5CF6]/20 blur-2xl" />
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="h-2.5 w-24 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
        <div className="flex gap-1.5">
          <span className="h-2 w-6 rounded-full bg-white/15" />
          <span className="h-2 w-6 rounded-full bg-white/15" />
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-white/10 bg-[#101525] p-3">
        <div className="h-2.5 w-2/3 rounded bg-white/25" />
        <div className="mt-2 h-2 w-5/6 rounded bg-white/10" />
        <div className="mt-3 flex gap-2">
          <span className="h-5 w-16 rounded-md bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
          <span className="h-5 w-16 rounded-md border border-white/15 bg-white/5" />
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        <div className="h-10 rounded-lg border border-white/10 bg-[#101525]" />
        <div className="h-10 rounded-lg border border-white/10 bg-[#101525]" />
        <div className="h-10 rounded-lg border border-white/10 bg-[#101525]" />
      </div>
    </div>
  );
}

type PortfolioCardProps = {
  project: PortfolioProject;
  compact?: boolean;
};

export function PortfolioCard({ project, compact = false }: PortfolioCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101525] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/50 hover:shadow-[0_12px_40px_-12px_rgba(56,189,248,0.22)] sm:p-6">
      <div>
        <ConceptMockup variant={project.variant} title={project.title} />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#38BDF8]">
            {project.category}
          </span>
          <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C4B5FD]">
            {project.badge}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#F8FAFC]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
          {project.summary}
        </p>

        {!compact && (
          <ul className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-[#F8FAFC]/90"
              >
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/10 bg-[#080B14] px-2.5 py-1 text-xs font-medium text-[#A1A1AA]"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
