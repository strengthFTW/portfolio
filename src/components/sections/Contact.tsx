import { useState } from "react";
import { Section, SectionHeader } from "../ui/Section";
import { 
  HiOutlineEnvelope,
  HiOutlineClipboardDocument,
  HiCheck
} from "react-icons/hi2";
import { FiArrowUpRight } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "riteshpashikantii@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    {
      name: "GitHub",
      handle: "@strengthFTW",
      link: "https://github.com/strengthFTW",
      icon: <FaGithub size={24} />
    },
    {
      name: "LinkedIn",
      handle: "ritesh-pashikanti",
      link: "https://linkedin.com/in/ritesh-pashikanti",
      icon: <FaLinkedin size={24} />
    },
    {
      name: "X",
      handle: "@strength__ftw",
      link: "https://x.com/strength__ftw",
      icon: <FaXTwitter size={24} />
    }
  ];

  return (
    <Section id="Contact" className="py-32 flex flex-col items-center">
      <SectionHeader 
        title="CONTACT" 
        subtitle="Let's build something incredible together." 
      />
      
      <div className="w-full max-w-4xl flex flex-col gap-12 px-6 lg:px-12 mt-12">
        
        {/* Email Block */}
        <div className="w-full bg-[var(--surface)]/30 border border-[var(--border)]/10 rounded-2xl p-5 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-[var(--accent)]/30 transition-colors group">
          
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)]/20 flex items-center justify-center shrink-0">
              <HiOutlineEnvelope size={24} className="text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm text-[var(--text-secondary)] mb-1">Email</span>
              <a href={`mailto:${email}`} className="font-display text-xl sm:text-2xl text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors">
                {email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-6 self-end sm:self-auto">
            <FiArrowUpRight size={24} className="text-[var(--text-secondary)] hidden sm:block opacity-50 group-hover:opacity-100 transition-opacity" />
            <button 
              onClick={handleCopy}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)]/20 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all bg-[var(--bg-primary)]"
            >
              {copied ? <HiCheck size={18} className="text-green-500" /> : <HiOutlineClipboardDocument size={18} />}
              <span className="font-mono text-sm">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        {/* Socials Block */}
        <div className="flex flex-col gap-6 mt-4">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] ml-2">
            Find Me On
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {socials.map((social) => (
              <a 
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 p-6 rounded-2xl bg-[var(--surface)]/30 border border-[var(--border)]/10 hover:border-[var(--accent)]/50 transition-colors group"
              >
                <div className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                  {social.icon}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-display text-lg tracking-wide text-[var(--text-primary)] leading-none">{social.name}</span>
                  <span className="font-mono text-xs text-[var(--text-secondary)] opacity-80">{social.handle}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </Section>
  );
}
