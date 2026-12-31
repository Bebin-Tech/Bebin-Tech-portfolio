"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Code2, Lightbulb, Heart } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { soundEffects } from "@/lib/soundEffects";
import { CountUp, Reveal, SpotlightCard, StaggerGroup, StaggerItem, TiltFrame } from "@/components/MotionPrimitives";

const highlights = [
  { icon: <Code2 size={18} />, label: "Clean Code", desc: "Readable components and clear structure" },
  { icon: <Lightbulb size={18} />, label: "Problem Solver", desc: "Breaking problems into smaller steps" },
  { icon: <Heart size={18} />, label: "Detail-Oriented", desc: "Attention to layout and usability" },
];

const techBadges = ["React", "Python", "Flutter", "Dart", "Django", "Flask", "PostgreSQL", "MySQL", "Machine Learning"];

function AboutAvatar3D() {
  const [isSpinning, setIsSpinning] = useState(false);

  const triggerSpin = () => {
    if (isSpinning) return;
    soundEffects.playSpin();
    setIsSpinning(true);
    setTimeout(() => setIsSpinning(false), 950);
  };

  return (
    <TiltFrame intensity={10}>
      <motion.div
        animate={{ rotateY: isSpinning ? 360 : 0 }}
        transition={{ rotateY: { duration: 0.9, ease: [0.34, 1.56, 0.64, 1] } }}
        onClick={triggerSpin}
        onMouseEnter={() => soundEffects.playHover(1.1)}
        title="Click to spin portrait"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "330px",
          height: "390px",
          margin: "0 auto",
          borderRadius: "1.6rem",
          padding: "2px",
          cursor: "pointer",
          background: "linear-gradient(135deg, var(--accent), var(--accent-secondary), var(--accent-light))",
          boxShadow: "0 24px 60px -18px rgba(0,0,0,0.5), 0 0 36px -10px var(--accent-glow)",
        }}
      >
        <div
          style={{
            position: "relative",
            borderRadius: "calc(1.6rem - 2px)",
            overflow: "hidden",
            width: "100%",
            height: "100%",
            background: "var(--bg-surface-solid)",
          }}
        >
          <Image
            src="/images/bebin-r-portrait.png"
            alt="Bebin R — Full Stack Developer"
            fill
            sizes="(max-width: 768px) 90vw, 330px"
            style={{ objectFit: "cover", objectPosition: "center 18%" }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              background: "rgba(9, 13, 26, 0.78)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(34, 197, 94, 0.42)",
              borderRadius: "999px",
              padding: "0.3rem 0.72rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              color: "#4ade80",
              fontSize: "0.72rem",
              fontWeight: 600,
            }}
          >
            <span className="status-dot" style={{ width: 6, height: 6 }} />
            AI &amp; Data Science student
          </div>
        </div>
      </motion.div>
    </TiltFrame>
  );
}

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-xl">
        <Reveal style={{ marginBottom: "3rem" }}>
          <p className="section-label">Get to know me</p>
          <h2 className="section-title">About Me</h2>
        </Reveal>

        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 0.95fr) minmax(0, 1.65fr)",
            gap: "clamp(2rem, 5vw, 4rem)",
            alignItems: "start",
          }}
        >
          {/* Left column: Avatar + Location + Animated Stats */}
          <Reveal x={-24} y={0} delay={0.08}>
            <AboutAvatar3D />

            <div
              style={{
                marginTop: "1.2rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.42rem",
                color: "var(--text-secondary)",
                fontSize: "0.86rem",
              }}
            >
              <MapPin size={15} style={{ color: "var(--accent)" }} />
              {personalInfo.location}
            </div>

            <div
              style={{
                marginTop: "1.4rem",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.85rem",
              }}
            >
              {[
                { node: <CountUp target={25} suffix="+" />, label: "Full-stack projects" },
                { node: <CountUp target={3} />, label: "ML learning projects" },
                { node: "2025", label: "Degree started" },
                { node: "May 2026", label: "ML internship" },
              ].map((stat) => (
                <SpotlightCard
                  key={stat.label}
                  style={{ padding: "1.1rem 0.9rem", textAlign: "center", borderRadius: "1rem" }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      color: "var(--accent)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {stat.node}
                  </div>
                  <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                    {stat.label}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>

          {/* Right column: Bio + Philosophy + Highlights + Stack */}
          <Reveal x={24} y={0} delay={0.14}>
            <p
              style={{
                fontSize: "1.06rem",
                color: "var(--text-secondary)",
                lineHeight: 1.82,
                marginBottom: "1.2rem",
              }}
            >
              {personalInfo.bio}
            </p>
            <p
              style={{
                fontSize: "1.06rem",
                color: "var(--text-secondary)",
                lineHeight: 1.82,
                marginBottom: "1.6rem",
              }}
            >
              {personalInfo.bio2}
            </p>

            <blockquote
              style={{
                borderLeft: "3px solid var(--accent)",
                background: "var(--accent-soft)",
                borderRadius: "0 0.9rem 0.9rem 0",
                padding: "1.1rem 1.35rem",
                marginBottom: "2rem",
                fontStyle: "italic",
                color: "var(--text-primary)",
                fontSize: "1.02rem",
                lineHeight: 1.7,
              }}
            >
              &ldquo;{personalInfo.philosophy}&rdquo;
            </blockquote>

            <StaggerGroup
              stagger={0.07}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
                gap: "0.9rem",
                marginBottom: "2.25rem",
              }}
            >
              {highlights.map((h) => (
                <StaggerItem key={h.label}>
                  <SpotlightCard style={{ padding: "1.15rem", height: "100%", borderRadius: "1rem" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                      <span
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "0.65rem",
                          background: "var(--accent-soft)",
                          color: "var(--accent)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {h.icon}
                      </span>
                      <div>
                        <div style={{ fontWeight: 650, fontSize: "0.88rem", color: "var(--text-primary)" }}>
                          {h.label}
                        </div>
                        <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.22rem", lineHeight: 1.5 }}>
                          {h.desc}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.68rem",
                  color: "var(--text-muted)",
                  marginBottom: "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                Core technologies &amp; stack
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
                {techBadges.map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ y: -2, scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    onMouseEnter={() => soundEffects.playHover(1.22)}
                    style={{
                      background: "var(--accent-soft)",
                      border: "1px solid var(--glass-border)",
                      color: "var(--accent)",
                      borderRadius: "999px",
                      padding: "0.38rem 0.9rem",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      fontFamily: "var(--font-mono)",
                      cursor: "default",
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
