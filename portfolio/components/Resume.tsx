"use client";

import { Download, FileText, ArrowRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { Magnetic, Reveal, SpotlightCard } from "@/components/MotionPrimitives";

export default function Resume() {
  return (
    <section id="resume" className="section-padding">
      <div style={{ maxWidth: "860px", margin: "0 auto" }}>
        <Reveal>
          <SpotlightCard
            style={{
              padding: "clamp(2.5rem, 6vw, 4rem) clamp(1.5rem, 4vw, 3rem)",
              textAlign: "center",
              background: "radial-gradient(ellipse 80% 70% at 50% 0%, var(--accent-glow), transparent 70%), var(--bg-surface)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "1.1rem",
                  background: "var(--accent-soft)",
                  border: "1px solid var(--glass-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.5rem",
                  color: "var(--accent)",
                }}
              >
                <FileText size={28} />
              </div>

              <p className="section-label" style={{ justifyContent: "center" }}>
                Career documents
              </p>

              <h2
                className="section-title"
                style={{
                  maxWidth: "560px",
                  marginBottom: "1rem",
                }}
              >
                Want to know more about my experience?
              </h2>

              <p
                style={{
                  fontSize: "1.02rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.72,
                  marginBottom: "2.25rem",
                  maxWidth: "500px",
                }}
              >
                My resume covers my complete work history, skills, projects, and education. Updated regularly with my latest work.
              </p>

              <div style={{ display: "flex", gap: "0.9rem", justifyContent: "center", flexWrap: "wrap" }}>
                <Magnetic>
                  <a
                    href={personalInfo.resumeUrl}
                    download
                    className="btn-primary"
                    style={{ fontSize: "0.94rem", padding: "0.9rem 1.9rem" }}
                  >
                    <Download size={17} />
                    Download Resume
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="btn-secondary"
                    style={{ fontSize: "0.94rem", padding: "0.9rem 1.9rem" }}
                  >
                    Get In Touch
                    <ArrowRight size={16} />
                  </a>
                </Magnetic>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
