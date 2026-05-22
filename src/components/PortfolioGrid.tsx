import { BarChart3, Leaf, Blocks } from "lucide-react";

const VECTORS = [
  {
    icon: BarChart3,
    title: "Financial Modeling & Valuation",
    tags: ["DCF", "LBO", "Comps", "Equity Research"],
    summary:
      "Building rigorous discounted cash flow models, leveraged buyout analyses, and comparable company frameworks to determine intrinsic enterprise value.",
    accent: "var(--color-accent)",
    accentBg: "var(--color-accent-light)",
  },
  {
    icon: Leaf,
    title: "ESG & Doughnut Economics",
    tags: ["ESG", "Sustainability", "Impact Investing", "Circular Economy"],
    summary:
      "Integrating Environmental, Social, and Governance factors with Kate Raworth's Doughnut Economics framework to evaluate sustainable long-term value creation.",
    accent: "var(--color-success)",
    accentBg: "var(--color-success-light)",
  },
  {
    icon: Blocks,
    title: "Fintech & Blockchain Infrastructure",
    tags: ["DeFi", "Smart Contracts", "Tokenization", "Digital Assets"],
    summary:
      "Analyzing the convergence of traditional financial infrastructure with decentralized protocols, programmable money, and tokenized asset architectures.",
    accent: "var(--color-accent)",
    accentBg: "var(--color-accent-light)",
  },
];

export default function PortfolioGrid() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-3">
            Research Vectors
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-foreground)]">
            Active Research Domains
          </h2>
          <p className="mt-3 max-w-xl text-[var(--color-muted)]">
            Three interconnected pillars of inquiry, each reinforcing a
            holistic view of modern financial systems.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VECTORS.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="group relative rounded-xl border border-[var(--color-border)] bg-white p-8 transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:-translate-y-1 hover:border-[var(--color-accent)]/30"
              >
                {/* Icon */}
                <div
                  className="mb-5 inline-flex items-center justify-center rounded-lg p-3 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: v.accentBg }}
                >
                  <Icon size={22} style={{ color: v.accent }} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-3">
                  {v.title}
                </h3>

                {/* Summary */}
                <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-5">
                  {v.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {v.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block rounded-md bg-[var(--color-surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--color-muted)] border border-[var(--color-border)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover accent line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ backgroundColor: v.accent }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
