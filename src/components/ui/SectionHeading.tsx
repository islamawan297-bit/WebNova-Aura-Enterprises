type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  headingAs?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  headingAs = "h2",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  const HeadingTag = headingAs;

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClasses}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-medium tracking-wider text-[#C4B5FD] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
        {eyebrow}
      </span>
      <HeadingTag className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
        {title}
      </HeadingTag>
      {description && (
        <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
