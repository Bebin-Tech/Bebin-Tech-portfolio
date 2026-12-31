"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderGit2, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, personalInfo } from "@/data/portfolio";
import { Magnetic, Reveal, SpotlightCard, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding">
      <div className="container-xl">
        <Reveal className="projects-heading">
          <div>
            <p className="section-label">Featured work</p>
            <h2 className="section-title">Projects &amp; Applications</h2>
          </div>
          <p className="section-subtitle">
            Purpose-built platforms for academic coordination, campus resources, and connected teams.
          </p>
        </Reveal>

        {/* Flagship featured projects */}
        <div className="projects-featured-stack">
          {featured.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <SpotlightCard as="article">
                <div className="project-featured-grid">
                  <div className="project-featured-body">
                    <div className="project-card-meta">
                      <span className="project-icon-badge">
                        <FolderGit2 size={21} />
                      </span>
                      <span className="project-badge">Flagship Project · 0{idx + 1}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-desc">{project.description}</p>

                    <ul className="project-highlights">
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>

                    <div className="project-tags">
                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <a
                        className="btn-primary"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View Project: ${project.title}`}
                      >
                        View Project <ArrowUpRight size={15} />
                      </a>
                      <a
                        className="btn-secondary"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub: ${project.title}`}
                      >
                        <FaGithub size={15} /> GitHub
                      </a>
                      {project.writeup && (
                        <Link className="btn-secondary" href={project.writeup}>
                          Read notes <ArrowUpRight size={15} />
                        </Link>
                      )}
                    </div>
                  </div>

                  {project.workflow && (
                    <div className="project-featured-visual">
                      <div className="workflow-diagram">
                        <p className="workflow-caption">
                          <Layers size={12} style={{ display: "inline", marginRight: 6, verticalAlign: "-1px" }} />
                          System Workflow
                        </p>
                        <ol className="workflow-steps">
                          {project.workflow.map((step, stepIdx) => (
                            <li className="workflow-step" key={step}>
                              <span className="workflow-step-num">{stepIdx + 1}</span>
                              <span className="workflow-step-text">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Supporting projects in balanced 2-column grid */}
        <StaggerGroup className="projects-secondary-grid" stagger={0.1}>
          {secondary.map((project) => (
            <StaggerItem key={project.id} style={{ height: "100%" }}>
              <SpotlightCard as="article" style={{ height: "100%" }}>
                <div className="project-card-body">
                  <div className="project-card-meta">
                    <span className="project-icon-badge">
                      <FolderGit2 size={20} />
                    </span>
                    <span className="project-badge">Project Study</span>
                  </div>

                  {project.image && (
                    <div className="project-media-preview">
                      <Image
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        width={800}
                        height={500}
                        sizes="(max-width: 920px) 92vw, 560px"
                      />
                    </div>
                  )}

                  {project.workflow && !project.image && (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                        marginBottom: "1.25rem",
                      }}
                    >
                      {project.workflow.map((step, sIdx) => (
                        <div
                          key={step}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            padding: "0.6rem 0.75rem",
                            borderRadius: "0.65rem",
                            background: "var(--glass-bg)",
                            border: "1px solid var(--border)",
                            fontSize: "0.75rem",
                            color: "var(--text-secondary)",
                          }}
                        >
                          <span className="workflow-step-num" style={{ width: 20, height: 20, fontSize: "0.64rem" }}>
                            {sIdx + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <h3 className="project-title project-title-sm">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-desc">{project.description}</p>

                  <ul className="project-highlights">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <div className="project-tags">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      className="btn-primary"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View Project: ${project.title}`}
                    >
                      View Project <ArrowUpRight size={15} />
                    </a>
                    <a
                      className="btn-secondary"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub: ${project.title}`}
                    >
                      <FaGithub size={15} /> GitHub
                    </a>
                    {project.demo && (
                      <a
                        className="btn-secondary"
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Magnetic>
            <a
              className="btn-secondary"
              style={{ marginTop: "2.5rem" }}
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={16} /> Browse all repositories on GitHub <ArrowUpRight size={15} />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
