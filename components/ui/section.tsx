import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={cn("t-eyebrow flex items-center gap-2", dark ? "text-brand-200" : "text-brand-800", className)}>{children}</p>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  lead,
  dark,
  align = "left",
  className,
  id,
  as: As = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
  id?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center [&>p:first-child]:justify-center" : "max-w-3xl", className)} data-reveal>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <As id={id} className={cn(As === "h1" ? "t-h1" : "t-h2", "mt-5", dark ? "text-white" : "text-ink-950")}>{title}</As>
      {lead && <p className={cn("t-lead measure mt-5", dark ? "text-white/72" : "text-n-600", align === "center" && "mx-auto")}>{lead}</p>}
    </div>
  );
}
