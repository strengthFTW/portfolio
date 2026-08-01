// Experience section — no images
import { motion } from "motion/react";
import { experiences, experienceOverview } from "../../data/content";
import { Section, SectionHeader } from "../ui/Section";
import { HiArrowUpRight } from "react-icons/hi2";

interface PillGroupProps {
  label: string;
  items: string[];
  delay?: number;
}

function PillGroup({ label, items, delay = 0 }: PillGroupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <p className="font-mono text-sm uppercase tracking-[0.25em] text-[var(--accent)] mb-5">
        {label}
      </p>
      <div className="flex flex-wrap gap-3">
        {items.map((item) => (
          <span
            key={item}
            className="font-mono text-base px-5 py-2.5 border border-[var(--border)]/20 text-[var(--text-secondary)] hover:border-[var(--accent)]/40 hover:text-[var(--text-primary)] transition-all duration-300 cursor-default"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <Section id="Experience">
      <SectionHeader title="Experience" />

      {/* Overview grid */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-8 mb-20 p-8 border border-[var(--border)]/10 bg-[var(--surface)]/40"
      >
        <PillGroup label="Focus Areas" items={experienceOverview.focusAreas} delay={0.05} />
        <PillGroup label="Primary Stack" items={experienceOverview.primaryStack} delay={0.15} />
        <PillGroup label="Tools & Platforms" items={experienceOverview.tools} delay={0.25} />
      </motion.div>

      {/* Experience entries */}
      <div className="space-y-0">
        {experiences.map((exp, index) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.33, 1, 0.68, 1] }}
            className="group relative grid md:grid-cols-[200px_1fr] gap-8 py-10 border-b border-[var(--border)]/10 last:border-b-0"
          >
            {/* Left: company + duration */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                {exp.company}
              </span>
              <span className="font-mono text-xs text-[var(--text-secondary)] opacity-60 leading-relaxed">
                {exp.duration}
              </span>
            </div>

            {/* Right: content */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="font-display text-3xl md:text-4xl tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-300">
                  {exp.title}
                </h3>
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 w-10 h-10 border border-[var(--border)]/20 flex items-center justify-center text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300"
                  aria-label={`Visit ${exp.company}`}
                >
                  <HiArrowUpRight size={16} />
                </a>
              </div>

              <p className="text-[var(--text-secondary)] leading-relaxed text-lg mb-6">
                {exp.description}
              </p>

              {/* Highlight chips */}
              {exp.highlights && (
                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((h) => (
                    <span
                      key={h}
                      className="font-mono text-xs px-3 py-1 bg-[var(--accent)]/8 border border-[var(--accent)]/20 text-[var(--accent)]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Hover accent line */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--accent)] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
