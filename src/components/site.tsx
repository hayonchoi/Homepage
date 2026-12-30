import type { ReactNode } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="wrap grid gap-6 pb-14 pt-14 md:pb-20 md:pt-24 lg:grid-cols-[5fr_6fr] lg:items-end lg:gap-24">
      <h1 className="text-5xl md:text-7xl">{title}</h1>
      <p className="max-w-[36em] text-lg leading-relaxed text-muted-foreground md:text-xl">{children}</p>
    </header>
  );
}

const buttonStyles = {
  solid: "bg-accent text-white hover:bg-primary",
  bright: "bg-[#2fd3c6] text-[#04211f] hover:bg-white",
  line: "border border-current hover:bg-current/10",
};

type ButtonLinkProps = { href: string; look?: keyof typeof buttonStyles; children: ReactNode };

export function ButtonLink({ href, look = "solid", children }: ButtonLinkProps) {
  const className = cn(
    "inline-flex min-h-12 items-center rounded px-6 py-3 font-semibold transition-colors",
    buttonStyles[look],
  );
  return href.startsWith("/") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <a href={href} className={className}>{children}</a>
  );
}

export const textLink =
  "font-semibold text-accent underline decoration-1 underline-offset-4 hover:text-primary hover:decoration-2";
