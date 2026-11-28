import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-electric uppercase sm:mb-4 sm:text-[0.8rem]">
        {label}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12] xl:text-5xl xl:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:mt-5 sm:text-lg lg:text-xl lg:leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
