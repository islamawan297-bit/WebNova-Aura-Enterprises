import { LinkButton } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon, ServiceIcon } from "@/components/ui/Icons";
import type { ServiceItem } from "@/types";

type ServiceCardProps = {
  service: ServiceItem;
  compact?: boolean;
};

export function ServiceCard({ service, compact = false }: ServiceCardProps) {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101525] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/50 hover:shadow-[0_12px_40px_-12px_rgba(139,92,246,0.28)] sm:p-7">
      <div>
        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-gradient-to-br from-[#8B5CF6]/20 to-[#38BDF8]/15 text-[#38BDF8] transition-transform duration-300 group-hover:scale-105">
          <ServiceIcon icon={service.icon} className="h-6 w-6" />
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-[#F8FAFC]">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
          {compact ? service.shortDescription : service.description}
        </p>

        {!compact && (
          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase">
              Key Deliverables
            </p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#F8FAFC]/90"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 pt-2">
        <LinkButton
          href={compact ? "/services" : service.ctaHref}
          variant="secondary"
          size="sm"
          className="w-full justify-between"
        >
          <span>{compact ? "Explore Service" : service.ctaLabel}</span>
          <ArrowRightIcon className="h-4 w-4 text-[#38BDF8]" />
        </LinkButton>
      </div>
    </article>
  );
}
