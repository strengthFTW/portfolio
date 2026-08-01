import { useState } from "react";
import { Section, SectionHeader } from "../ui/Section";
import { resumeData, RESUME_LINK } from "../../data/content";
import { motion, AnimatePresence } from "motion/react";
import { 
  HiOutlineAcademicCap, 
  HiOutlineTrophy, 
  HiOutlineCheckBadge, 
  HiOutlinePlayCircle,
  HiOutlineSparkles,
  HiArrowUpRight,
  HiXMark
} from "react-icons/hi2";

export default function Resume() {
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  return (
    <Section id="Resume">
      <SectionHeader 
        title="PROFILE" 
        subtitle="A detailed overview of my education, certifications, achievements, and interests beyond tech." 
      />
      
      {/* Editorial Documents Buttons (Moved up!) */}
      <div className="max-w-5xl mx-auto mb-16 flex flex-col sm:flex-row gap-6">
        <a 
          href={RESUME_LINK} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center justify-between p-6 bg-[var(--surface)]/30 border border-[var(--border)]/10 hover:border-[var(--accent)] hover:text-[var(--accent)] group transition-all w-full sm:w-80"
        >
           <span className="font-display text-xl tracking-wide">View Resume</span>
           <HiArrowUpRight size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
        </a>
        <button 
          onClick={() => setIsCertModalOpen(true)} 
          className="flex items-center justify-between p-6 bg-[var(--surface)]/30 border border-[var(--border)]/10 hover:border-[var(--accent)] hover:text-[var(--accent)] group transition-all w-full sm:w-80"
        >
           <span className="font-display text-xl tracking-wide">Browse Certificates</span>
           <HiArrowUpRight size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Education Card */}
        <div className="bg-[var(--surface)]/30 border border-[var(--border)]/10 p-8 lg:p-10 flex flex-col group hover:border-[var(--accent)]/30 transition-colors">
          <div className="flex items-center gap-3 mb-6 text-[var(--accent)]">
            <HiOutlineAcademicCap size={28} />
            <span className="font-mono text-xs tracking-[0.2em] uppercase">01 / Education</span>
          </div>
          <h4 className="text-2xl lg:text-3xl font-display text-[var(--text-primary)] leading-tight mb-2">
            B.Tech in Computer Science
          </h4>
          <h5 className="text-xl text-[var(--text-secondary)] mb-6">
            Artificial Intelligence & Machine Learning
          </h5>
          <div className="mt-auto pt-6 border-t border-[var(--border)]/10">
            <div className="font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase mb-3">
              {resumeData.education.institution}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-primary)]">{resumeData.education.duration}</span>
            </div>
          </div>
        </div>

        {/* Achievements Card */}
        <div className="bg-[var(--surface)]/30 border border-[var(--border)]/10 p-8 lg:p-10 flex flex-col group hover:border-[var(--accent)]/30 transition-colors">
          <div className="flex items-center gap-3 mb-6 text-[var(--accent)]">
            <HiOutlineTrophy size={28} />
            <span className="font-mono text-xs tracking-[0.2em] uppercase">02 / Achievements</span>
          </div>
          <h4 className="text-2xl lg:text-3xl font-display text-[var(--text-primary)] leading-tight mb-4">
            Cisco NetAcad Riders
          </h4>
          <div className="inline-block px-4 py-2 bg-[var(--accent)]/10 border border-[var(--accent)]/30 text-[var(--accent)] font-mono text-sm w-fit mb-6">
            Top 10 • Gold Medal
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed mt-auto pt-6 border-t border-[var(--border)]/10">
            {resumeData.achievements.description}
          </p>
        </div>

        {/* Certifications Card */}
        <div className="bg-[var(--surface)]/30 border border-[var(--border)]/10 p-8 lg:p-10 flex flex-col group hover:border-[var(--accent)]/30 transition-colors">
          <div className="flex items-center gap-3 mb-6 text-[var(--accent)]">
            <HiOutlineCheckBadge size={28} />
            <span className="font-mono text-xs tracking-[0.2em] uppercase">03 / Certifications</span>
          </div>
          <ul className="flex flex-col gap-4 mt-2">
            {resumeData.certifications.items.map((cert) => (
              <li key={cert.name} className="flex items-start gap-4">
                <HiOutlineSparkles className="shrink-0 text-[var(--accent)] mt-1" size={18} />
                <span className="text-lg text-[var(--text-primary)] leading-snug">{cert.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Beyond Tech Card */}
        <div className="bg-[var(--surface)]/30 border border-[var(--border)]/10 p-8 lg:p-10 flex flex-col group hover:border-[var(--accent)]/30 transition-colors">
          <div className="flex items-center gap-3 mb-6 text-[var(--accent)]">
            <HiOutlinePlayCircle size={28} />
            <span className="font-mono text-xs tracking-[0.2em] uppercase">04 / Beyond Tech</span>
          </div>
          <h4 className="text-2xl lg:text-3xl font-display text-[var(--text-primary)] leading-tight mb-2">
            YouTube Creator
          </h4>
          <h5 className="text-xl text-[var(--text-primary)] mb-6">
            1.3K+ Subscribers • <span className="text-[var(--accent)]">Anime Content</span>
          </h5>
          <p className="text-[var(--text-secondary)] leading-relaxed mt-auto pt-6 border-t border-[var(--border)]/10">
            {resumeData.beyondTech.description}
          </p>
        </div>

      </div>

      {/* Certifications Modal Gallery */}
      <AnimatePresence>
        {isCertModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-[var(--bg-primary)]/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-[var(--surface)] border border-[var(--border)]/20 w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl"
              data-lenis-prevent="true"
            >
              <div className="sticky top-0 bg-[var(--surface)]/90 backdrop-blur border-b border-[var(--border)]/10 p-6 md:px-10 flex justify-between items-center z-10">
                <h3 className="font-display text-2xl tracking-wide text-[var(--text-primary)]">Certifications Gallery</h3>
                <button 
                  onClick={() => setIsCertModalOpen(false)} 
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors p-2"
                  aria-label="Close modal"
                >
                   <HiXMark size={28} />
                </button>
              </div>
              <div className="p-6 md:p-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                 {resumeData.certifications.items.map((cert) => (
                   <div key={cert.name} className="flex flex-col gap-4">
                     {cert.image ? (
                         <a 
                           href={cert.link || cert.image} 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           className="aspect-[4/3] bg-[var(--bg-primary)] border border-[var(--border)]/10 flex items-center justify-center p-2 text-center hover:border-[var(--accent)] transition-colors group cursor-pointer relative overflow-hidden"
                         >
                           <img 
                             src={cert.image} 
                             alt={cert.name} 
                             className="w-full h-full object-cover rounded-sm transition-all duration-500" 
                           />
                           <div className="absolute inset-0 bg-[var(--accent)]/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                         </a>
                     ) : (
                       <div className="aspect-[4/3] bg-[var(--bg-primary)] border border-[var(--border)]/10 flex items-center justify-center p-8 text-center hover:border-[var(--accent)]/30 transition-colors group cursor-pointer relative overflow-hidden">
                         <div className="absolute inset-0 bg-[var(--accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                         <span className="font-mono text-sm tracking-widest uppercase text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors">
                           {cert.name.split(" ").slice(0, 3).join(" ")}
                         </span>
                       </div>
                     )}
                     <span className="font-mono text-sm text-[var(--text-secondary)] leading-relaxed">{cert.name}</span>
                   </div>
                 ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </Section>
  );
}
