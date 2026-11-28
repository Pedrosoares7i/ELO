import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const variants = {
  primary: "bg-brand text-cream hover:bg-brand/90",
  secondary: "border border-brand/20 bg-surface text-brand hover:border-gold",
};

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: keyof typeof variants;
};

export function ButtonLink({ to, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
