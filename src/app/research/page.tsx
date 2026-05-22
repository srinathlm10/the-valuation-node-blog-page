import type { Metadata } from "next";
import { BookOpen, FileText, Database } from "lucide-react";

export const metadata: Metadata = {
  title: "Research",
  description: "Research methodology, data sources, and analytical frameworks.",
};

const FRAMEWORKS = [
  {
    icon: FileText,
    title: "Fundamental Valuation",
    description: "DCF, LBO, and comparable company analysis frameworks grounded in first-principles financial theory.",
  },
  {
    icon: BookOpen,
    title: "ESG & Sustainability",
    description: "Kate Raworth's Doughnut Economics, UN SDGs, and SASB materiality-based scoring methodologies.",
  },
  {
    icon: Database,
    title: "Quantitative Analysis",
    description: "Statistical modeling, Monte Carlo simulation, and data-driven portfolio construction techniques.",
  },
];

export default function ResearchPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
            Research
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Methodology & Frameworks
          </h1>
          <p className="mt-3 max-w-xl text-[var(--color-muted)]">
            The analytical lenses and research frameworks that underpin all published analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FRAMEWORKS.map((fw) => {
            const Icon = fw.icon;
            return (
              <div
                key={fw.title}
                className="rounded-xl border border-[var(--color-border)] bg-white p-8 transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:-translate-y-0.5"
              >
                <div className="inline-flex items-center justify-center rounded-lg bg-[var(--color-accent-light)] p-3 mb-5">
                  <Icon size={22} className="text-[var(--color-accent)]" />
                </div>
                <h3 className="text-lg font-bold mb-3">{fw.title}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  {fw.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
