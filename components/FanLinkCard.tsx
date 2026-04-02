import type { ReactNode } from "react";

export type FanLinkVariant = "squircle" | "dark" | "outline" | "accent" | "neutral";

type FanLinkCardProps = {
  href: string;
  ariaLabel: string;
  variant: FanLinkVariant;
  children: ReactNode;
  bounceHover?: boolean;
};

const variantClasses: Record<FanLinkVariant, string> = {
  squircle:
    "bg-[#252528] text-white border-[#1a1a1c] shadow-[0_6px_24px_rgba(0,0,0,0.2)] rounded-2xl",
  dark: "bg-[#1a1a1b] text-white border-[#1a1a1b] rounded-2xl",
  outline: "bg-[#faf8f5] text-[#3d2f24] border-[#c9b89a] rounded-2xl",
  accent: "bg-[#a65d48] text-white border-[#a65d48] rounded-2xl",
  neutral: "bg-neutral-100 text-[#1D1D1F] border-neutral-200 rounded-2xl",
};

export function FanLinkCard({
  href,
  ariaLabel,
  variant,
  children,
  bounceHover = false,
}: FanLinkCardProps) {
  const openInNewTab = href.startsWith("http");

  return (
    <a
      href={href}
      {...(openInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={[
        "flex size-14 min-h-14 min-w-14 shrink-0 items-center justify-center border",
        bounceHover
          ? "fan-tile-bounce"
          : "transition-transform hover:scale-[1.06] motion-reduce:transition-none motion-reduce:hover:scale-100",
        "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white",
        "focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#252528]",
        "[&_svg]:size-7",
        variant === "squircle" ? "motion-safe:hover:shadow-[0_10px_28px_rgba(0,0,0,0.25)]" : "",
        variantClasses[variant],
      ].join(" ")}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
