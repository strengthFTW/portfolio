import { motion } from "motion/react";
import { aboutContent } from "../../data/content";
import { Section, SectionHeader } from "../ui/Section";

export default function About() {
  return (
    <Section id="About" className="bg-[var(--bg-secondary)]">
      <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-start">
        {/* Text content */}
        <div>
          <SectionHeader title="About Me" />

          <div className="space-y-6">
            {aboutContent.paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
                className={`leading-relaxed text-[var(--text-secondary)] ${
                  i === 0
                    ? "text-2xl lg:text-3xl font-display text-[var(--text-primary)] tracking-tight"
                    : "text-lg"
                }`}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Tag pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {aboutContent.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs uppercase tracking-[0.2em] px-4 py-2 border border-[var(--accent)]/30 text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 transition-all duration-300 cursor-default"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
