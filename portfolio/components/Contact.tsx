"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Mail, Send, CheckCircle, MapPin, Clock, Copy, Check } from "lucide-react";
import { FaGithub, FaInstagram } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { soundEffects } from "@/lib/soundEffects";
import { EASE_EDITORIAL, Reveal, SpotlightCard } from "@/components/MotionPrimitives";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--bg-primary)",
  border: "1px solid var(--border)",
  borderRadius: "0.75rem",
  padding: "0.82rem 1rem",
  fontSize: "0.9rem",
  color: "var(--text-primary)",
  outline: "none",
  transition: "border-color 0.25s ease, box-shadow 0.25s ease",
  fontFamily: "var(--font-inter), sans-serif",
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      soundEffects.playClick();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard optional */
    }
  };

  const onSubmit = async (data: FormData) => {
    soundEffects.playClick();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    console.log("Form data:", data);
    setSending(false);
    setSubmitted(true);
    soundEffects.playSuccess();
    reset();
    setTimeout(() => setSubmitted(false), 6000);
  };

  const contactLinks = [
    {
      icon: <Mail size={19} />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: <FaInstagram size={19} />,
      label: "Instagram",
      value: "instagram.com/bebin.tech",
      href: personalInfo.instagram,
    },
    {
      icon: <FaGithub size={19} />,
      label: "GitHub",
      value: personalInfo.github.replace("https://", ""),
      href: personalInfo.github,
    },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-xl">
        <Reveal style={{ marginBottom: "3rem" }}>
          <p className="section-label">Let&apos;s connect</p>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hi? I&apos;d love to hear from you. I&apos;m currently open to new opportunities.
          </p>
        </Reveal>

        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr)",
            gap: "2.5rem",
            alignItems: "start",
          }}
        >
          <Reveal x={-20} y={0} delay={0.08}>
            <div style={{ marginBottom: "1.75rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)", fontSize: "0.88rem" }}>
                <MapPin size={15} style={{ color: "var(--accent)" }} />
                {personalInfo.location}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)", fontSize: "0.88rem" }}>
                <Clock size={15} style={{ color: "var(--accent)" }} />
                IST (UTC+5:30) · Available Mon–Sat
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {contactLinks.map((link) => (
                <SpotlightCard key={link.label} style={{ borderRadius: "1rem" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      padding: "1rem 1.2rem",
                    }}
                  >
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.9rem",
                        textDecoration: "none",
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "0.7rem",
                          background: "var(--accent-soft)",
                          border: "1px solid var(--glass-border)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--accent)",
                          flexShrink: 0,
                        }}
                      >
                        {link.icon}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginBottom: "0.12rem", fontFamily: "var(--font-mono)" }}>
                          {link.label}
                        </div>
                        <div
                          style={{
                            fontSize: "0.88rem",
                            fontWeight: 550,
                            color: "var(--text-primary)",
                            overflowWrap: "anywhere",
                          }}
                        >
                          {link.value}
                        </div>
                      </div>
                    </a>

                    {link.label === "Email" && (
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        className="carousel-btn"
                        style={{ width: 34, height: 34, flexShrink: 0 }}
                      >
                        {copied ? <Check size={14} style={{ color: "#22c55e" }} /> : <Copy size={14} />}
                      </button>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>

          <Reveal x={20} y={0} delay={0.14}>
            <SpotlightCard style={{ padding: "clamp(1.6rem, 3vw, 2.25rem)" }}>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "1rem",
                      padding: "3.5rem 0",
                      textAlign: "center",
                    }}
                  >
                    <CheckCircle size={52} style={{ color: "#22c55e" }} />
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 700, color: "var(--text-primary)" }}>
                      Message Sent!
                    </h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                      Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
                  >
                    <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.4rem" }}>
                          Name <span style={{ color: "var(--accent)" }}>*</span>
                        </label>
                        <input
                          id="contact-name"
                          {...register("name", { required: "Name is required" })}
                          placeholder="John Doe"
                          style={{
                            ...inputStyle,
                            borderColor: errors.name ? "#ef4444" : "var(--border)",
                          }}
                          onFocus={(e) => {
                            e.currentTarget.style.borderColor = "var(--accent)";
                            e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-glow)";
                          }}
                          onBlur={(e) => {
                            e.currentTarget.style.borderColor = errors.name ? "#ef4444" : "var(--border)";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        />
                        {errors.name && (
                          <p style={{ fontSize: "0.74rem", color: "#ef4444", marginTop: "0.3rem" }}>{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.4rem" }}>
                          Email <span style={{ color: "var(--accent)" }}>*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          {...register("email", {
                            required: "Email is required",
                            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" },
                          })}
                          placeholder="john@example.com"
                          style={{
                            ...inputStyle,
                            borderColor: errors.email ? "#ef4444" : "var(--border)",
                          }}
                          onFocus={(e) => {
                            e.currentTarget.style.borderColor = "var(--accent)";
                            e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-glow)";
                          }}
                          onBlur={(e) => {
                            e.currentTarget.style.borderColor = errors.email ? "#ef4444" : "var(--border)";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        />
                        {errors.email && (
                          <p style={{ fontSize: "0.74rem", color: "#ef4444", marginTop: "0.3rem" }}>{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.4rem" }}>
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        {...register("subject")}
                        placeholder="Project collaboration, job opportunity..."
                        style={inputStyle}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = "var(--accent)";
                          e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-glow)";
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = "var(--border)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "0.4rem" }}>
                        Message <span style={{ color: "var(--accent)" }}>*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        {...register("message", {
                          required: "Message is required",
                          minLength: { value: 10, message: "Message too short" },
                        })}
                        placeholder="Tell me about your project or opportunity..."
                        rows={5}
                        style={{
                          ...inputStyle,
                          resize: "vertical",
                          borderColor: errors.message ? "#ef4444" : "var(--border)",
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = "var(--accent)";
                          e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-glow)";
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = errors.message ? "#ef4444" : "var(--border)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      />
                      {errors.message && (
                        <p style={{ fontSize: "0.74rem", color: "#ef4444", marginTop: "0.3rem" }}>{errors.message.message}</p>
                      )}
                    </div>

                    <button
                      id="contact-submit"
                      type="submit"
                      disabled={sending}
                      className="btn-primary"
                      style={{
                        justifyContent: "center",
                        opacity: sending ? 0.75 : 1,
                        cursor: sending ? "wait" : "pointer",
                        padding: "0.9rem 1.75rem",
                      }}
                    >
                      {sending ? (
                        <>
                          <span
                            style={{
                              width: "16px",
                              height: "16px",
                              border: "2px solid currentColor",
                              borderTopColor: "transparent",
                              borderRadius: "50%",
                              display: "inline-block",
                              animation: "spin-cw 0.7s linear infinite",
                            }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
