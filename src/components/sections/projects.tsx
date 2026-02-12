"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink } from "lucide-react";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import Image from "next/image";
import Link from "next/link";

interface Project {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  status?: string;
  image?: string;
  github?: string;
  website?: string;
}

const projects: Project[] = [
  {
    slug: "pulsar",
    title: "PULSAR",
    description:
      "Physiological monitoring smartwatch for medical use. Validated with 50+ patients at Clinique Hartmann.",
    tech: ["ESP32-S3", "FreeRTOS", "BLE", "Custom PCB"],
    status: "In Production",
    image: "/images/pulsar.png",
    website: "https://medivietech.com",
  },
  {
    slug: "babycam",
    title: "BABYCAM",
    description:
      "Intelligent baby surveillance system with smart alerts, temperature monitoring, and cry detection.",
    tech: ["ESP32-S3", "Computer Vision", "Dart/Flutter"],
    status: "Prototype Completed",
    github: "https://github.com/tomhyg/BABYCAM",
    website: "https://medivietech.com",
  },
  {
    slug: "thesleepguard",
    title: "TheSleepGuard",
    description:
      "Sleep monitoring wristband using HRV analysis. Developed during international exchange at UDESC, Brazil.",
    tech: ["C++", "Embedded Sensors", "Signal Processing"],
    github: "https://github.com/tomhyg/TheSleepGuard",
  },
  {
    slug: "sabor-dance",
    title: "sabor-dance",
    description: "TypeScript web application with modern web technologies.",
    tech: ["TypeScript", "Web"],
    github: "https://github.com/tomhyg/sabor-dance",
  },
  {
    slug: "app",
    title: "APP",
    description: "Mobile/Web application development project.",
    tech: ["Mobile", "Web"],
    github: "https://github.com/tomhyg/APP",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const isLarge = index === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={isLarge ? "md:col-span-2" : "md:col-span-1"}
    >
      <CardContainer containerClassName="w-full">
        <CardBody className="group relative w-full overflow-hidden rounded-2xl border border-white/5 bg-card-bg p-6 transition-all duration-300 hover:border-forest/30 hover:shadow-[0_0_40px_rgba(209,208,225,0.15)]">
          {/* Glow effect on hover */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-forest/20 via-transparent to-orchid/10" />
          </div>

          {/* Image */}
          {project.image && (
            <CardItem translateZ={100} className="w-full mb-4">
              <Image
                src={project.image}
                alt={project.title}
                width={800}
                height={400}
                className={`w-full object-cover rounded-xl group-hover:shadow-xl ${
                  isLarge ? "h-64" : "h-48"
                }`}
              />
            </CardItem>
          )}

          {/* Header */}
          <CardItem translateZ={50} className="w-full">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-forest">
                {project.title}
              </h3>
              <div className="flex gap-2">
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
            {project.status && (
              <span className="inline-block rounded-full bg-forest/10 px-3 py-0.5 font-mono text-xs text-forest">
                {project.status}
              </span>
            )}
          </CardItem>

          {/* Description */}
          <CardItem as="p" translateZ={40} className="mt-3 text-sm leading-relaxed text-muted-text">
            {project.description}
          </CardItem>

          {/* Tech stack */}
          <CardItem translateZ={30} className="mt-4 w-full">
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
          </CardItem>

          {/* View Project Link */}
          <CardItem translateZ={20} className="mt-5 w-full">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-forest transition-colors hover:text-orchid"
            >
              View Project Details →
            </Link>
          </CardItem>
        </CardBody>
      </CardContainer>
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

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
