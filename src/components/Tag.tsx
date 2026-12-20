import type { ReactNode } from "react";

/** Small pill used for technologies and keywords. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
