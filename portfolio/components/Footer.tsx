"use client";

import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaInstagram } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Magnetic } from "@/components/MotionPrimitives";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "2.75rem 1.5rem",
      }}
    >
      <div className="footer-layout">
        <div>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "1.02rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.2rem",
            }}
          >
            <span style={{ color: "var(--accent)" }}>&lt;</span>
            {personalInfo.name}
            <span style={{ color: "var(--accent)" }}>/&gt;</span>
          </a>
        </div>

        <div className="footer-socials">
          {[
            { href: personalInfo.github, icon: <FaGithub size={17} />, label: "GitHub" },
            { href: personalInfo.instagram, icon: <FaInstagram size={17} />, label: "Instagram" },
            { href: `mailto:${personalInfo.email}`, icon: <Mail size={17} />, label: "Email" },
          ].map((social) => (
            <Magnetic key={social.label} strength={0.28}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="carousel-btn"
              >
                {social.icon}
              </a>
            </Magnetic>
          ))}
        </div>

        <div className="footer-right">
          <Magnetic strength={0.25}>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp size={16} />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
