import { useState, useEffect } from "react";
import { projects } from "../../data/content";
import { SectionHeader } from "../ui/Section";
import { motion } from "motion/react";
import { HiArrowUpRight } from "react-icons/hi2";
import { AiFillGithub } from "react-icons/ai";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);
  const [pendingProject, setPendingProject] = useState(0);

  // Debounce the image switch so it only updates when scrolling pauses
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveProject(pendingProject);
    }, 150);
    return () => clearTimeout(timer);
  }, [pendingProject]);

  return (
    <section id="Projects" className="py-20 lg:py-32 pb-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-24 xl:px-36 mb-16">
        <SectionHeader title="Projects" subtitle="Things I've built" className="mb-0" />
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-[400px_1fr] xl:grid-cols-[450px_1fr] gap-12 lg:gap-32 max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Left Column: Sticky Image */}
        <div className="relative hidden lg:block sticky top-32 lg:top-48 self-start">
          <div className="w-full aspect-[5/4] max-h-[70vh] relative flex items-center justify-center">
            {projects.map((project, index) => (
              <img
                key={project.id}
                src={project.imageSrc}
                alt={project.imageAlt}
                className={`absolute inset-0 m-auto w-full h-full object-contain drop-shadow-2xl transition-all duration-700 ease-in-out ${
                  activeProject === index ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Scrollable Entries */}
        <div className="flex flex-col gap-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              onViewportEnter={() => setPendingProject(index)}
              viewport={{ margin: "-30% 0px -50% 0px" }}
              className={`flex flex-col transition-opacity duration-500 ${
                activeProject === index ? "opacity-100" : "opacity-40 hover:opacity-70 lg:opacity-30 lg:hover:opacity-50"
              }`}
            >
              {/* Mobile Image (hidden on Desktop) */}
              <div className="lg:hidden w-full aspect-video mb-8 bg-[var(--surface)] border border-[var(--border)]/10 p-4">
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="font-display text-4xl md:text-5xl tracking-tight text-[var(--text-primary)] transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex shrink-0 items-center gap-2">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 border border-[var(--border)]/20 flex items-center justify-center text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300"
                      aria-label="View on GitHub"
                    >
                      <AiFillGithub size={24} />
                    </a>
                  )}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 border border-[var(--border)]/20 flex items-center justify-center text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300"
                    aria-label="View Live Project"
                  >
                    <HiArrowUpRight size={20} />
                  </a>
                </div>
              </div>

              <p className="text-xl text-[var(--text-secondary)] leading-relaxed mb-8 max-w-3xl">
                {project.description}
              </p>

              {project.techStack && (
                <div className="flex flex-wrap gap-3">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-sm px-4 py-2 border border-[var(--accent)]/50 text-[var(--accent)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
