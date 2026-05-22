import type { Metadata } from "next";
import { Briefcase } from "lucide-react";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Ongoing research projects and case studies in financial modeling, ESG, and fintech.",
};

const PROJECTS = [
  {
    title: "Multi-Stage DCF Framework",
    status: "Active",
    description: "A modular discounted cash flow engine supporting 2-stage and 3-stage models with scenario analysis and Monte Carlo simulation for sensitivity testing.",
    tags: ["DCF", "Python", "Financial Modeling"],
  },
  {
    title: "ESG Scoring Dashboard",
    status: "In Progress",
    description: "An interactive dashboard aggregating ESG metrics from public filings and mapping them against Doughnut Economics planetary boundaries.",
    tags: ["ESG", "Data Viz", "Sustainability"],
  },
  {
    title: "DeFi Yield Analyzer",
    status: "Research",
    description: "Comparative yield analysis across major DeFi protocols — evaluating risk-adjusted returns, impermanent loss, and smart contract risk scores.",
    tags: ["DeFi", "Blockchain", "Risk Analysis"],
  },
];

export default function PortfolioPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
            Portfolio
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Projects & Case Studies
          </h1>
          <p className="mt-3 max-w-xl text-[var(--color-muted)]">
            Active research projects spanning quantitative finance, sustainability frameworks, and decentralized technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="group rounded-xl border border-[var(--color-border)] bg-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between mb-4">
                <Briefcase size={18} className="text-[var(--color-accent)]" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-success)] bg-[var(--color-success-light)] px-2 py-0.5 rounded-full">
                  {project.status}
                </span>
              </div>
              <h3 className="text-base font-bold mb-2">{project.title}</h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[11px] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] px-2 py-0.5 rounded text-[var(--color-muted)]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
