import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  count?: number;
  children: ReactNode;
}

export default function Section({ title, count, children }: SectionProps) {
  return (
    <section className="section">
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        {count !== undefined && <span className="section-count">{count} авто</span>}
      </div>
      {children}
    </section>
  );
}
