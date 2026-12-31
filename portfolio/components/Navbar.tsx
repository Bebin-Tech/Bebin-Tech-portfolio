"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { soundEffects } from "@/lib/soundEffects";
import ThemePicker from "@/components/ThemePicker";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

interface NavbarProps {
  theme: "dark" | "light" | "aurora";
  changeTheme: (theme: "dark" | "light" | "aurora") => void;
}

export default function Navbar({ theme, changeTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let frame = 0;
    let positions: { id: string; top: number }[] = [];
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      setActiveSection([...positions].reverse().find((section) => y >= section.top - 150)?.id ?? "");
    };
    const measure = () => {
      positions = navLinks.flatMap((link) => {
        const el = document.getElementById(link.href.slice(1));
        return el ? [{ id: el.id, top: el.getBoundingClientRect().top + window.scrollY }] : [];
      });
      update();
    };
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const handleNavClick = (href: string) => {
    soundEffects.playClick();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-nav-inner">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              soundEffects.playClick();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onMouseEnter={() => soundEffects.playHover(1.2)}
            className="nav-brand"
          >
            <span style={{ color: "var(--accent)" }}>&lt;</span>
            {personalInfo.firstName}
            <span style={{ color: "var(--accent)" }}> /&gt;</span>
          </a>

          <div
            className="desktop-nav"
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <div className="nav-pill-bar" role="group" aria-label="Portfolio sections">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    className={`nav-pill-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    onMouseEnter={() => soundEffects.playHover(1)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        className="nav-pill-indicator"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </div>

            <a
              href={personalInfo.resumeUrl}
              download
              onClick={() => soundEffects.playClick()}
              onMouseEnter={() => soundEffects.playHover(1.15)}
              className="btn-primary"
              style={{ fontSize: "0.78rem", padding: "0.52rem 1.05rem" }}
            >
              <Download size={13} />
              Resume
            </a>
          </div>

          <div className="navbar-controls">
            <ThemePicker
              theme={theme}
              onChange={(next) => {
                soundEffects.playToggle();
                changeTheme(next);
              }}
            />
            <button
              onClick={() => {
                soundEffects.playClick();
                setMenuOpen(!menuOpen);
              }}
              className="mobile-menu-toggle"
              aria-label="Toggle menu"
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                borderRadius: "999px",
                width: "36px",
                height: "36px",
                cursor: "pointer",
                color: "var(--text-primary)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 110,
              background: "var(--bg-primary)",
              backdropFilter: "blur(24px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2rem",
              paddingTop: "64px",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: EASE_EDITORIAL }}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: activeSection === link.href.slice(1) ? "var(--accent)" : "var(--text-primary)",
                  textDecoration: "none",
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href={personalInfo.resumeUrl}
              download
              className="btn-primary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06, duration: 0.4, ease: EASE_EDITORIAL }}
              onClick={() => {
                soundEffects.playClick();
                setMenuOpen(false);
              }}
              style={{ marginTop: "0.5rem" }}
            >
              <Download size={16} />
              Download Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
