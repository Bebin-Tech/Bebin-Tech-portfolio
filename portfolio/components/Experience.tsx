"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, MapPin, Award, ChevronRight } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 45%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="section-padding">
      <div style={{ maxWidth: "940px", margin: "0 auto" }}>
        <Reveal style={{ marginBottom: "3.25rem" }}>
          <p className="section-label">Professional Trajectory</p>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            Practical experience with Python, data preparation, and supervised learning.
          </p>
        </Reveal>

        <div ref={timelineRef} style={{ position: "relative" }}>
          {/* Base timeline rail */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "19px",
              top: 0,
              bottom: 0,
              width: "2px",
              background: "var(--border)",
              borderRadius: "99px",
              overflow: "hidden",
            }}
          >
            {/* Scroll-linked animated progress fill */}
            <motion.div
              style={{
                width: "100%",
                height: "100%",
                transformOrigin: "top",
                scaleY: lineScale,
                background: "linear-gradient(to bottom, var(--accent), var(--accent-secondary))",
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {experience.map((exp, i) => (
              <Reveal key={exp.id} delay={i * 0.12} x={-16} y={16} style={{ paddingLeft: "56px", position: "relative" }}>
                {/* Pulsing timeline node */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "9px",
                    top: "1.6rem",
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    background: "var(--bg-primary)",
                    border: "2.5px solid var(--accent)",
                    boxShadow: "0 0 18px var(--accent-glow)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 2,
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "var(--accent)",
                    }}
                  />
                </div>

                <SpotlightCard style={{ padding: "clamp(1.5rem, 3vw, 2rem)" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "0.75rem",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.3rem",
                          fontWeight: 700,
                          color: "var(--text-primary)",
                          marginBottom: "0.35rem",
                        }}
                      >
                        {exp.role}
                      </h3>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                        <Briefcase size={14} style={{ color: "var(--accent)" }} />
                        <span style={{ fontWeight: 600, color: "var(--accent)", fontSize: "0.94rem" }}>
                          {exp.company}
                        </span>
                        <span style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>•</span>
                        <span
                          style={{
                            fontSize: "0.72rem",
                            color: "var(--accent)",
                            background: "var(--accent-soft)",
                            border: "1px solid var(--glass-border)",
                            borderRadius: "999px",
                            padding: "0.2rem 0.65rem",
                            fontFamily: "var(--font-mono)",
                            fontWeight: 600,
                          }}
                        >
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <div
                        style={{
                          fontSize: "0.82rem",
                          fontWeight: 600,
                          color: "var(--text-secondary)",
                          fontFamily: "var(--font-mono)",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {exp.duration}
                      </div>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.3rem",
                          color: "var(--text-muted)",
                          fontSize: "0.78rem",
                        }}
                      >
                        <MapPin size={12} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: "0 0 1.4rem 0",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.65rem",
                    }}
                  >
                    {exp.description.map((bullet, bi) => (
                      <li
                        key={bi}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.6rem",
                          fontSize: "0.94rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.68,
                        }}
                      >
                        <ChevronRight size={15} style={{ color: "var(--accent)", marginTop: "4px", flexShrink: 0 }} />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    {exp.achievements.map((ach) => (
                      <span
                        key={ach}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem",
                          background: "var(--accent-soft)",
                          border: "1px solid var(--glass-border)",
                          color: "var(--accent-secondary)",
                          borderRadius: "999px",
                          padding: "0.32rem 0.78rem",
                          fontSize: "0.74rem",
                          fontWeight: 600,
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        <Award size={12} />
                        {ach}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
