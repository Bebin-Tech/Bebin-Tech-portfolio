"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiDjango, SiFlask, SiHtml5, SiCss, SiJavascript, SiReact,
  SiPython, SiPostgresql, SiMysql,
  SiGit, SiGithub, SiDocker, SiVscodium, SiScikitlearn,
  SiFlutter, SiDart,
} from "react-icons/si";
import { Cpu } from "lucide-react";
import { skills } from "@/data/portfolio";
import { soundEffects } from "@/lib/soundEffects";
import { EASE_EDITORIAL, Reveal } from "@/components/MotionPrimitives";

const iconMap: Record<string, React.ReactElement> = {
  SiDjango: <SiDjango />,
  SiFlask: <SiFlask />,
  SiHtml5: <SiHtml5 />,
  SiCss: <SiCss />,
  SiJavascript: <SiJavascript />,
  SiReact: <SiReact />,
  SiPython: <SiPython />,
  SiPostgresql: <SiPostgresql />,
  SiMysql: <SiMysql />,
  SiGit: <SiGit />,
  SiGithub: <SiGithub />,
  SiDocker: <SiDocker />,
  SiVscodium: <SiVscodium />,
  SiScikitlearn: <SiScikitlearn />,
  SiFlutter: <SiFlutter />,
  SiDart: <SiDart />,
  SiOpenai: <Cpu />,
};

const categories = [
  { id: "all", title: "All Skills" },
  { id: "frontend", title: "Frontend" },
  { id: "mobile", title: "Mobile" },
  { id: "backend", title: "Backend & ML" },
  { id: "database", title: "Database" },
  { id: "tools", title: "Tools" },
];

function SkillCard({ name, icon, color }: { name: string; icon: string; color: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.88, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
      whileHover={{ y: -5, scale: 1.03 }}
      onMouseEnter={() => {
        soundEffects.playHover(1.2);
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "var(--bg-elevated)" : "var(--bg-surface)",
        border: `1px solid ${hovered ? color : "var(--border)"}`,
        borderRadius: "1.1rem",
        padding: "1.4rem 1rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.75rem",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        backdropFilter: "blur(12px)",
        boxShadow: hovered ? `0 16px 36px -10px ${color}40, 0 0 18px -6px ${color}33` : "var(--shadow-card)",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.25s ease",
          background: `radial-gradient(circle at 50% 45%, ${color}24 0%, transparent 72%)`,
          pointerEvents: "none",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          fontSize: "2.25rem",
          color: hovered ? color : "var(--text-secondary)",
          transition: "color 0.25s ease, transform 0.3s cubic-bezier(0.22,1,0.36,1)",
          transform: hovered ? "scale(1.14)" : "scale(1)",
          display: "flex",
          position: "relative",
          zIndex: 1,
        }}
      >
        {iconMap[icon] ?? <Cpu />}
      </span>
      <span
        style={{
          fontSize: "0.8rem",
          fontWeight: 600,
          color: hovered ? "var(--text-primary)" : "var(--text-secondary)",
          textAlign: "center",
          fontFamily: "var(--font-mono)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const allSkills = [
    ...skills.frontend,
    ...skills.mobile,
    ...skills.backend,
    ...skills.database,
    ...skills.tools,
  ];

  const displayedSkills =
    activeTab === "all"
      ? allSkills
      : activeTab === "frontend"
      ? skills.frontend
      : activeTab === "mobile"
      ? skills.mobile
      : activeTab === "backend"
      ? skills.backend
      : activeTab === "database"
      ? skills.database
      : skills.tools;

  return (
    <section id="skills" className="section-padding">
      <div className="container-xl">
        <Reveal style={{ marginBottom: "2.5rem", textAlign: "center" }}>
          <p className="section-label" style={{ justifyContent: "center" }}>
            Technical Proficiency
          </p>
          <h2 className="section-title" style={{ textAlign: "center" }}>
            Skills &amp; Tech Stack
          </h2>
          <p className="section-subtitle" style={{ textAlign: "center", margin: "0 auto" }}>
            Technologies used in my web projects, Python experiments, and development workflow.
          </p>
        </Reveal>

        {/* Filter pills with shared layoutId indicator */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "0.35rem",
            padding: "0.35rem",
            margin: "0 auto 2.75rem",
            width: "fit-content",
            maxWidth: "100%",
            borderRadius: "999px",
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
          }}
        >
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  soundEffects.playTab();
                  setActiveTab(cat.id);
                }}
                style={{
                  position: "relative",
                  background: "transparent",
                  color: isActive ? "var(--accent-contrast)" : "var(--text-secondary)",
                  border: "none",
                  borderRadius: "999px",
                  padding: "0.55rem 1.2rem",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "color 0.25s ease",
                  zIndex: 1,
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "999px",
                      background: "linear-gradient(135deg, var(--accent), var(--accent-light))",
                      boxShadow: "0 8px 22px -6px var(--accent-glow)",
                      zIndex: -1,
                    }}
                  />
                )}
                {cat.title}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: "1rem",
          }}
        >
          <AnimatePresence mode="popLayout">
            {displayedSkills.map((skill) => (
              <SkillCard
                key={skill.name}
                name={skill.name}
                icon={skill.icon}
                color={skill.color}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
