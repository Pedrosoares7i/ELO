import type { ReactNode } from "react";

type CardProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function Card({ title, children, className = "" }: CardProps) {
  return (
    <section
      className={`flex flex-col rounded-2xl border border-brand/10 bg-surface p-5 shadow-sm shadow-brand/10 sm:p-6 ${className}`}
    >
      <h2 className="text-base font-semibold tracking-tight text-brand">{title}</h2>
      <div className="mt-4 flex flex-1 flex-col">{children}</div>
    </section>
  );
}
