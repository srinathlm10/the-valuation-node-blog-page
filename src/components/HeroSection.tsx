import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Subtle background accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-accent)]/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[var(--color-success)]/5 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        {/* Eyebrow */}
        <div className="animate-fade-in-up opacity-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-light)] px-4 py-1.5 text-xs font-semibold text-[var(--color-accent)] tracking-wide uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
            Quantitative Research Hub
          </span>
        </div>

        {/* Headline */}
        <h1 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-[var(--color-foreground)] animate-fade-in-up opacity-0 animation-delay-100">
          Valuation Modeling.
          <br />
          <span className="text-[var(--color-accent)]">Sustainable Finance.</span>
          <br />
          Technology Infrastructure.
        </h1>

        {/* Subheadline */}
        <p className="mt-6 max-w-2xl text-lg md:text-xl text-[var(--color-muted)] leading-relaxed animate-fade-in-up opacity-0 animation-delay-200">
          Deep analytical research at the intersection of financial engineering,
          ESG frameworks, and emerging fintech infrastructure. Turning complex
          financial dynamics into actionable intelligence.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-in-up opacity-0 animation-delay-300">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[var(--color-accent-hover)] hover:shadow-md transition-all duration-200"
            id="hero-cta-articles"
          >
            Explore Research
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-foreground)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-200"
            id="hero-cta-portfolio"
          >
            View Portfolio
          </Link>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-[var(--color-border)] pt-10 animate-fade-in-up opacity-0 animation-delay-400">
          {[
            { label: "Research Vectors", value: "3" },
            { label: "Focus Areas", value: "DCF · ESG · DeFi" },
            { label: "Framework", value: "Quantitative" },
            { label: "Approach", value: "Evidence-Based" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-sm font-mono font-semibold text-[var(--color-foreground)]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[var(--color-muted)] uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
