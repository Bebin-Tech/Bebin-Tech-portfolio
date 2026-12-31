"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, MapPin, Code2, BrainCircuit, Sparkles, Terminal } from "lucide-react";
import { FaGithub, FaInstagram } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { EASE_EDITORIAL, Magnetic, MarqueeStrip, TiltFrame } from "@/components/MotionPrimitives";

const roles = [
  "Full Stack Developer",
  "AI & Data Science Student",
  "Machine Learning Intern",
  "React · Django · Python Builder",
];

const toolkit = ["React", "Python", "Flutter", "Dart", "Django REST", "Flask", "PostgreSQL", "MySQL", "scikit-learn", "Git"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" ref={heroRef} className="professional-hero">
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="professional-hero-inner">
        <motion.div className="professional-copy" style={{ y: copyY }}>
          <motion.span
            className="opportunity-badge"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          >
            <i className="status-dot" aria-hidden="true" />
            Seeking ML / Full Stack internships · 2026–27
          </motion.span>

          <motion.p
            className="intro-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
          >
            Developer · Creator · Problem Solver
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.14, ease: EASE_EDITORIAL }}
          >
            Hi, I’m <span className="gradient-text">Bebin R.</span>
          </motion.h1>

          <motion.div
            className="hero-role-rotator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            <span style={{ color: "var(--text-muted)", marginRight: "0.5rem" }}>&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            className="professional-description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.26, ease: EASE_EDITORIAL }}
          >
            AI &amp; Data Science student and ML intern. I build React applications with Django and Flask, and explore predictive models in Python.
          </motion.p>

          <motion.div
            className="professional-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.34, ease: EASE_EDITORIAL }}
          >
            <Magnetic>
              <a className="btn-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn-secondary" href={personalInfo.resumeUrl} download>
                <Download size={15} /> Download résumé
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            className="professional-social"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: EASE_EDITORIAL }}
          >
            <span>LET’S CONNECT</span>
            <a className="social-pill" href={personalInfo.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <FaGithub size={16} /> GitHub
            </a>
            <a className="social-pill" href={personalInfo.instagram} aria-label="Instagram" target="_blank" rel="noreferrer">
              <FaInstagram size={16} /> Instagram
            </a>
            <a className="social-pill" href={`mailto:${personalInfo.email}`}>
              Say hello <ArrowUpRight size={13} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="profile-card-wrap"
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.94, y: 26 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: EASE_EDITORIAL }}
        >
          <motion.div
            className="floating-chip floating-chip-top"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={13} style={{ color: "var(--accent)" }} />
            AI &amp; Data Science
          </motion.div>

          <motion.div
            className="floating-chip floating-chip-bottom"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          >
            <Terminal size={13} style={{ color: "var(--accent-secondary)" }} />
            React · Python · ML
          </motion.div>

          <TiltFrame intensity={7}>
            <figure className="professional-profile profile-space" style={{ margin: 0 }}>
              <div className="profile-cosmos" aria-hidden="true">
                <div className="profile-nebula" />
                <div className="profile-starfield">
                  {Array.from({ length: 32 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        left: `${(i * 37 + 9) % 100}%`,
                        top: `${(i * 53 + 17) % 100}%`,
                        opacity: 0.35 + (i % 4) * 0.2,
                        width: i % 5 === 0 ? 3 : 2,
                        height: i % 5 === 0 ? 3 : 2,
                      }}
                    />
                  ))}
                </div>
                <div className="profile-orbit" />
              </div>
              <div className="profile-image">
                <Image
                  src="/images/bebin-r-portrait.png"
                  alt="Portrait of Bebin R, software developer and founder of Bebin Tech"
                  fill
                  sizes="(max-width: 800px) 90vw, 420px"
                  preload
                />
                <span className="profile-location">
                  <MapPin size={12} /> Coimbatore, India
                </span>
              </div>
              <figcaption><div className="profile-caption"><div><strong>Bebin R</strong><p>Developer &amp; Founder of Bebin Tech</p></div><span className="profile-monogram">BR</span></div><div className="profile-specialties"><span><Code2 size={15} /> Web applications</span><span><BrainCircuit size={15} /> Machine learning</span></div></figcaption>
            </figure>
          </TiltFrame>
        </motion.div>
      </div>

      <div className="professional-stack">
        <span className="stack-label">TOOLKIT</span>
        <MarqueeStrip items={toolkit} speed={26} />
        <a className="stack-link" href="#skills">
          View skills <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}
