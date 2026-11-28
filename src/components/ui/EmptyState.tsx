import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-1 flex-col items-start gap-3 rounded-xl bg-sage/10 p-4">
      <p className="text-sm font-medium text-brand">{title}</p>
      <p className="text-sm leading-relaxed text-brand/70">{description}</p>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
