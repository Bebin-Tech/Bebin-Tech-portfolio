"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { companyUrl } from "@/lib/identity";
import { Magnetic, Reveal, SpotlightCard } from "@/components/MotionPrimitives";

export default function OfficialPresence() {
  return (
    <section id="bebin-tech" className="section-padding">
      <div className="container-xl">
        <Reveal>
          <SpotlightCard
            style={{
              padding: "clamp(2rem, 4.5vw, 3.25rem)",
              background: "linear-gradient(135deg, var(--accent-soft), var(--bg-surface) 58%)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "2rem",
              }}
            >
              <div style={{ maxWidth: "680px" }}>
                <p className="section-label">
                  <Sparkles size={13} style={{ display: "inline" }} /> Company &amp; official presence
                </p>
                <h2 className="section-title" style={{ marginBottom: "0.85rem" }}>
                  Founder of <span className="gradient-text">Bebin Tech</span>
                </h2>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1.02rem" }}>
                  I founded Bebin Tech to provide software projects and development services for students and businesses.
                  Our work covers web applications, mobile applications, custom software and ERP solutions.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                <Magnetic>
                  <a className="btn-primary" href={companyUrl + "/"}>
                    Bebin Tech — company &amp; project store <ArrowUpRight size={16} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a className="btn-secondary" href={companyUrl + "/bebin-r"} rel="me">
                    Bebin R — founder biography <ArrowUpRight size={16} />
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
