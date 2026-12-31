"use client";

import { FaGithub } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { personalInfo, projects } from "@/data/portfolio";
import { Magnetic, Reveal, SpotlightCard, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export default function GitHub() {
  return (
    <section id="github" className="section-padding">
      <div className="container-xl">
        <Reveal>
          <p className="section-label">Source code</p>
          <h2 className="section-title">Explore my GitHub</h2>
          <p className="section-subtitle">
            Read the code, setup instructions, and project documentation. Current activity and repository statistics are available on GitHub.
          </p>
        </Reveal>

        <StaggerGroup className="source-links" stagger={0.07}>
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <SpotlightCard style={{ borderRadius: "1rem" }}>
                <a
                  className="source-link-card"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub size={19} style={{ color: "var(--accent)" }} aria-hidden="true" />
                  <span>{project.title}</span>
                  <ArrowUpRight className="source-link-arrow" size={16} aria-hidden="true" />
                </a>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Magnetic>
          <a className="btn-secondary" href={personalInfo.github} target="_blank" rel="noopener noreferrer">
            <FaGithub size={16} /> Visit GitHub profile <ArrowUpRight size={15} />
          </a>
        </Magnetic>
      </div>
    </section>
  );
}
