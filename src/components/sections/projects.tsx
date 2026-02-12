"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  status?: string;
  achievement?: string;
  features?: string[];
  github?: string;
  website?: string;
  size: "large" | "medium" | "small";
}

const projects: Project[] = [
  {
    title: "PULSAR",
    description:
      "Physiological monitoring smartwatch for medical use. Validated with 50+ patients at Clinique Hartmann.",
    tech: ["ESP32-S3", "FreeRTOS", "BLE", "Custom PCB"],
    status: "In Production",
    achievement: "Resolved FIFO data loss and SPI bus conflicts",
    website: "https://medivietech.com",
    size: "large",
  },
  {
    title: "BABYCAM",
    description:
      "Intelligent baby surveillance system with smart alerts, temperature monitoring, and cry detection.",
    tech: ["ESP32-S3", "Computer Vision", "Dart/Flutter"],
    status: "Prototype Completed",
    features: ["Smart Alerts", "Temperature Monitoring", "Cry Detection"],
    github: "https://github.com/tomhyg/BABYCAM",
    website: "https://medivietech.com",
    size: "medium",
  },
  {
    title: "TheSleepGuard",
    description:
      "Sleep monitoring wristband using HRV analysis. Developed during international exchange at UDESC, Brazil.",
    tech: ["C++", "Embedded Sensors", "Signal Processing"],
    features: ["Heart Rate Variability", "Sleep Stage Detection"],
    github: "https://github.com/tomhyg/TheSleepGuard",
    size: "medium",
  },
  {
    title: "sabor-dance",
    description: "TypeScript web application with modern web technologies.",
    tech: ["TypeScript", "Web"],
    github: "https://github.com/tomhyg/sabor-dance",
    size: "small",
  },
  {
    title: "APP",
    description: "Mobile/Web application development project.",
    tech: ["Mobile", "Web"],
    github: "https://github.com/tomhyg/APP",
    size: "small",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-card-bg p-6 transition-all duration-300 hover:border-forest/30 hover:shadow-[0_0_40px_rgba(6,105,36,0.15)] ${
        project.size === "large"
          ? "md:col-span-2 md:row-span-2"
          : project.size === "medium"
          ? "md:col-span-1 md:row-span-2"
          : "md:col-span-1"
      }`}
    >
      {/* Glow effect on hover */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-forest/20 via-transparent to-orchid/10" />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-forest">
              {project.title}
            </h3>
            {project.status && (
              <span className="mt-1 inline-block rounded-full bg-forest/10 px-3 py-0.5 font-mono text-xs text-forest">
                {project.status}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-muted-text transition-colors hover:bg-white/5 hover:text-foreground"
              >
                <Github size={18} />
              </a>
            )}
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-muted-text transition-colors hover:bg-white/5 hover:text-foreground"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-text">
          {project.description}
        </p>

        {/* Achievement */}
        {project.achievement && (
          <div className="mb-4 rounded-lg border border-forest/20 bg-forest/5 p-3">
            <p className="text-xs text-forest">
              <span className="font-semibold">Key Achievement:</span>{" "}
              {project.achievement}
            </p>
          </div>
        )}

        {/* Features */}
        {project.features && (
          <div className="mb-4 flex flex-wrap gap-2">
            {project.features.map((f) => (
              <span
                key={f}
                className="rounded-md bg-orchid/10 px-2 py-1 text-xs text-orchid"
              >
                {f}
              </span>
            ))}
          </div>
        )}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-xs text-muted-text"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" className="relative py-24 px-6" ref={ref}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-forest">
            PROJECTS
          </h2>
          <h3 className="text-3xl font-bold sm:text-4xl">
            What I&apos;ve <span className="gradient-text">Built</span>
          </h3>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3 md:auto-rows-[180px]">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
