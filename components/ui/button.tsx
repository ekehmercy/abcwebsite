import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold tracking-[-0.005em] transition-[background-color,color,box-shadow] duration-200 ease-out-soft disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  /* Deep teal with white text (10.5:1); hover teal #007C84 (4.98:1). */
  primary: "bg-brand-800 text-white hover:bg-brand-600",
  secondary: "bg-n-0 text-ink-950 shadow-[inset_0_0_0_1px_rgb(2_16_43/0.28)] hover:shadow-[inset_0_0_0_1px_var(--ink-950)]",
  ghost: "text-n-700 hover:text-n-950 hover:bg-n-100",
  light: "bg-white text-ink-950 hover:bg-brand-50",
  "outline-light": "text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.35)] hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.8)]",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[14px] rounded-[6px]",
  md: "h-12 px-5 text-[15px] rounded-[6px]",
  lg: "h-[52px] px-6 text-[15.5px] rounded-[6px]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  children: ReactNode;
};

export function LinkButton({ variant = "primary", size = "md", className, arrow, children, ...rest }: LinkButtonProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />}
    </Link>
  );
}

export function TextLink({ href, children, className, dark }: { href: string; children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline",
        dark ? "text-brand-200" : "text-brand-800",
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}
