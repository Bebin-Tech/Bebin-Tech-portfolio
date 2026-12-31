"use client";

import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import CertificateCarousel from "./CertificateCarousel";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";

const certificateGallery = [
  { title: "Soft Skill Development", issuer: "NPTEL · IIT Kharagpur", date: "January–March 2026 · 8 weeks · Elite", file: "certificate-6.pdf", preview: "certificate-6.jpg" },
  { title: "Business and Sustainable Development", issuer: "NPTEL · IIT Bombay", date: "August–September 2026 · 4 weeks", file: "certificate-7.pdf", preview: "certificate-7.jpg" },
  { title: "R Programming for Data Science | A Complete Courses to Learn", issuer: "Infosys Springboard", date: "24 September 2026", file: "certificate-8.pdf", preview: "certificate-8.jpg" },
  { title: "Learn Artificial Intelligence with TensorFlow", issuer: "Infosys Springboard", date: "24 September 2026", file: "certificate-9.pdf", preview: "certificate-9.jpg" },
  { title: "Natural Language Processing Fundamentals", issuer: "Infosys Springboard", date: "24 September 2026", file: "certificate-10.pdf", preview: "certificate-10.jpg" },
  { title: "Modern Web Application Development with MERN Stack", issuer: "KAHE · KGiSL MicroCollege", date: "5–9 January 2026 · 30 hours", file: "certificate-1.jpeg" },
  { title: "Acquiring Data", issuer: "FutureSkills Prime · nasscom", date: "16 March 2026", file: "certificate-2.jpeg" },
  { title: "Data Science & Analytics", issuer: "HP LIFE · HP Foundation", date: "2025", file: "certificate-3.jpeg" },
  { title: "Python Flask Development with Docker", issuer: "Alison", date: "15 April 2026", file: "certificate-4.jpeg" },
  { title: "Machine Learning with Artificial Intelligence", issuer: "Alison", date: "16 April 2026", file: "certificate-5.jpeg" },
];

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container-xl">
        <Reveal>
          <p className="section-label">Academic foundations</p>
          <h2 className="section-title">Education &amp; Certifications</h2>
        </Reveal>

        <Reveal delay={0.1} style={{ marginTop: "2rem" }}>
          <SpotlightCard style={{ padding: "clamp(1.6rem, 3vw, 2.25rem)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1.25rem", flexWrap: "wrap" }}>
              <span
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "1rem",
                  background: "var(--accent-soft)",
                  border: "1px solid var(--glass-border)",
                  color: "var(--accent)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={26} aria-hidden="true" />
              </span>
              <div style={{ flex: 1, minWidth: "240px" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {education.degree.title}
                </h3>
                <p style={{ color: "var(--accent)", marginTop: "0.45rem", fontWeight: 600 }}>
                  {education.degree.institution}
                </p>
                <p
                  style={{
                    color: "var(--text-muted)",
                    marginTop: "0.35rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.78rem",
                  }}
                >
                  {education.degree.duration} · {education.degree.location}
                </p>
                <p style={{ color: "var(--text-secondary)", marginTop: "1rem", lineHeight: 1.75 }}>
                  {education.degree.description}
                </p>

                <div
                  style={{
                    marginTop: "1.4rem",
                    paddingTop: "1.2rem",
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "1rem 2.25rem",
                  }}
                >
                  {education.schooling.map((item) => (
                    <div key={item.title} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <span style={{ fontWeight: 700, fontSize: "0.86rem", color: "var(--text-primary)" }}>
                        {item.title}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.75rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {item.duration}
                      </span>
                    </div>
                  ))}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginLeft: "auto", flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        color: "var(--text-muted)",
                      }}
                    >
                      Languages:
                    </span>
                    {education.languages.map((lang) => (
                      <span
                        key={lang}
                        style={{
                          fontSize: "0.76rem",
                          fontWeight: 600,
                          color: "var(--accent)",
                          background: "var(--accent-soft)",
                          border: "1px solid var(--glass-border)",
                          borderRadius: "999px",
                          padding: "0.2rem 0.65rem",
                        }}
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.16} style={{ marginTop: "3.25rem", scrollMarginTop: "100px" }}>
          <div id="certificates" className="certificate-gallery">
            <CertificateCarousel>
              {certificateGallery.map((cert) => (
                <article className="certificate-gallery-card" key={cert.file}>
                  <a
                    className="certificate-preview"
                    href={`/certificates/${cert.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View certificate: ${cert.title}`}
                  >
                    <Image
                      src={`/certificates/${cert.preview ?? cert.file}`}
                      alt={`${cert.title} certificate awarded to Bebin`}
                      fill
                      sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 380px"
                      style={{ objectFit: "contain" }}
                    />
                  </a>
                  <div className="certificate-details">
                    <h4>{cert.title}</h4>
                    <p>{cert.issuer}</p>
                    <p className="certificate-date">{cert.date}</p>
                    <a
                      href={`/certificates/${cert.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View certificate ↗: ${cert.title}`}
                    >
                      View certificate ↗
                    </a>
                  </div>
                </article>
              ))}
            </CertificateCarousel>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
