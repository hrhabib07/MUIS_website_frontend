import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
  goldAccent?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "center",
  goldAccent = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      <h2
        className={cn(
          "h2 text-muis-navy",
          goldAccent && "text-muis-gold",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="body-text mt-4 max-w-2xl text-muis-navy/80 mx-auto">
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-4 h-1 w-16 rounded-full bg-muis-gold",
          align === "center" ? "mx-auto" : "",
        )}
        aria-hidden
      />
    </div>
  );
}
