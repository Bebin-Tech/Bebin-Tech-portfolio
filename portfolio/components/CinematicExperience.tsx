"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { Play } from "lucide-react";
import { createIntroSound } from "@/lib/introSound";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import type { ReactNode } from "react";

export default function CinematicExperience({ children }: { children: ReactNode }) {
  const [intro, setIntro] = useState(false);
  const [sequence, setSequence] = useState(0);

  const audio = useRef<ReturnType<typeof createIntroSound> | null>(null);
  const soundPlayed = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  const stopSound = useCallback(() => {
    audio.current?.stop();
    audio.current = null;
  }, []);

  const dismiss = useCallback(() => {
    setIntro(false);
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const start = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopSound();
    try {
      audio.current = createIntroSound();
      void audio.current.resume().then((playing) => {
        if (playing) soundPlayed.current = true;
      });
    } catch {
      /* Audio is optional. */
    }
    setSequence((value) => value + 1);
    setIntro(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(dismiss, 2000);
  }, [dismiss, stopSound]);

  useEffect(() => {
    // Deep links skip the intro; fresh home visits get a brief kinetic reveal.
    const kickoff = setTimeout(() => {
      if (!window.location.hash) start();
    }, 0);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        soundPlayed.current = true;
        dismiss();
        stopSound();
      }
    };
    window.addEventListener("keydown", escape);
    return () => {
      clearTimeout(kickoff);
      if (timer.current) clearTimeout(timer.current);
      window.removeEventListener("keydown", escape);
      audio.current?.stop();
    };
  }, [start, dismiss, stopSound]);

  useEffect(() => {
    const resume = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key === "Escape") return;
      if (soundPlayed.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!audio.current) return;
      soundPlayed.current = true;
      void audio.current.resume().then((playing) => {
        soundPlayed.current = playing;
      });
    };
    window.addEventListener("pointerdown", resume);
    window.addEventListener("keydown", resume);
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="reading-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div inert={intro}>
        {children}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: "0.75rem" }}>
          <button className="intro-replay" onClick={start} aria-label="Replay intro">
            <Play size={12} /> Replay intro
          </button>
        </div>
      </div>

      <AnimatePresence>
        {intro && (
          <motion.div
            key={sequence}
            className="cinematic-intro"
            onClick={dismiss}
            initial={{ opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.9 }}
            transition={{ duration: 0.68, ease: EASE_EDITORIAL }}
          >
            <div className="cinematic-aura" aria-hidden="true" />
            <motion.div
              className="cinematic-ring"
              aria-hidden="true"
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1.05, opacity: 1 }}
              transition={{ duration: 1.4, ease: EASE_EDITORIAL }}
            />
            <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 1.5rem" }}>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "rgba(218, 205, 255, 0.72)",
                  marginBottom: "0.9rem",
                }}
              >
                Portfolio · 2026
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.75, delay: 0.2, ease: EASE_EDITORIAL }}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(3rem, 9vw, 6.5rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.05em",
                  lineHeight: 1,
                  background: "linear-gradient(120deg, #ffffff, #e0c8ff 50%, #7ef5e1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Bebin Tech
              </motion.h2>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.4, ease: EASE_EDITORIAL }}
                style={{
                  height: "1.5px",
                  width: "84px",
                  margin: "1.25rem auto 0",
                  background: "linear-gradient(90deg, transparent, #c4a2ff, transparent)",
                }}
              />
            </div>
            <button
              type="button"
              className="cinematic-skip"
              onClick={(e) => {
                e.stopPropagation();
                dismiss();
              }}
            >
              Skip intro
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
