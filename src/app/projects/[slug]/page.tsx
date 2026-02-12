"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SparklesCore } from "@/components/ui/sparkles";

interface ProjectData {
  title: string;
  subtitle: string;
  description: string[];
  tech: string[];
  status?: string;
  achievement?: string;
  features?: string[];
  image?: string;
  github?: string;
  website?: string;
}

const projectsData: Record<string, ProjectData> = {
  pulsar: {
    title: "PULSAR",
    subtitle: "Physiological Monitoring Smartwatch",
    description: [
      "PULSAR is a medical-grade physiological monitoring smartwatch designed for clinical use. The device continuously monitors vital signs and transmits data via BLE to healthcare providers.",
      "Validated with 50+ patients at Clinique Hartmann, the watch integrates custom PCB design, ESP32-S3 firmware running FreeRTOS, and low-energy Bluetooth communication.",
      "Key engineering challenges included resolving FIFO data loss issues in the sensor pipeline and debugging SPI bus conflicts between multiple peripherals on a shared bus.",
    ],
    tech: ["ESP32-S3", "FreeRTOS", "BLE", "Custom PCB", "SPI", "I2C", "C/C++"],
    status: "In Production",
    achievement: "Resolved FIFO data loss and SPI bus conflicts for reliable patient monitoring",
    features: [
      "Continuous vital sign monitoring",
      "BLE data transmission",
      "Custom PCB design",
      "Clinical validation (50+ patients)",
      "Low-power optimization",
      "Real-time data processing",
    ],
    image: "/images/pulsar.png",
    website: "https://medivietech.com",
  },
  babycam: {
    title: "BABYCAM",
    subtitle: "Intelligent Baby Surveillance System",
    description: [
      "BABYCAM is an intelligent baby monitoring system that combines embedded hardware with computer vision and a Flutter mobile app for real-time alerts.",
      "The system monitors temperature, detects crying patterns, and provides smart alerts to parents through a user-friendly mobile interface.",
      "Developed at Medivietech, the project integrates ESP32-S3 hardware with Dart/Flutter frontend and real-time monitoring capabilities.",
    ],
    tech: ["ESP32-S3", "Computer Vision", "Dart/Flutter", "Real-time Monitoring", "C/C++"],
    status: "Prototype Completed",
    features: [
      "Smart alerts system",
      "Temperature monitoring",
      "Cry detection algorithm",
      "Mobile app (Flutter)",
      "Real-time video stream",
      "Low-latency communication",
    ],
    github: "https://github.com/tomhyg/BABYCAM",
    website: "https://medivietech.com",
  },
  thesleepguard: {
    title: "TheSleepGuard",
    subtitle: "Sleep Monitoring Wristband",
    description: [
      "TheSleepGuard is a sleep monitoring wristband that uses Heart Rate Variability (HRV) analysis to track sleep quality and detect sleep stages.",
      "Developed during an international exchange at UDESC in Brazil, the project combines embedded C++ firmware with real-time signal processing algorithms.",
      "The wristband captures physiological data and processes it on-device to provide sleep stage classification without cloud dependency.",
    ],
    tech: ["C++", "Embedded Sensors", "Signal Processing", "HRV Analysis"],
    features: [
      "Heart rate variability analysis",
      "Sleep stage detection",
      "On-device signal processing",
      "Low-power wristband design",
      "Data logging and export",
    ],
    github: "https://github.com/tomhyg/TheSleepGuard",
  },
  "sabor-dance": {
    title: "sabor-dance",
    subtitle: "Web Application",
    description: [
      "A modern TypeScript web application built with current web technologies and best practices.",
    ],
    tech: ["TypeScript", "Web"],
    github: "https://github.com/tomhyg/sabor-dance",
  },
  app: {
    title: "APP",
    subtitle: "Mobile/Web Application",
    description: [
      "A mobile and web application development project exploring cross-platform development patterns.",
    ],
    tech: ["Mobile", "Web"],
    github: "https://github.com/tomhyg/APP",
  },
};

export default function ProjectPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = projectsData[slug];

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Project not found</h1>
          <Link href="/#projects" className="mt-4 inline-block text-forest hover:underline">
            Back to projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pb-24">
      {/* Background sparkles */}
      <div className="pointer-events-none fixed inset-0">
        <SparklesCore
          id="project-sparkles"
          background="transparent"
          minSize={0.3}
          maxSize={1}
          particleDensity={40}
          particleColor="#d1d0e1"
          speed={0.4}
          className="h-full w-full"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 pt-28">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-text transition-colors hover:text-forest"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8"
        >
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-4xl font-bold sm:text-5xl">
              <span className="gradient-text">{project.title}</span>
            </h1>
            {project.status && (
              <span className="rounded-full bg-forest/10 px-4 py-1 font-mono text-xs text-forest">
                {project.status}
              </span>
            )}
          </div>
          <p className="text-xl text-muted-text">{project.subtitle}</p>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 flex gap-3"
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-muted-text transition-colors hover:border-forest/30 hover:text-forest"
            >
              <Github size={16} />
              GitHub
            </a>
          )}
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-muted-text transition-colors hover:border-orchid/30 hover:text-orchid"
            >
              <ExternalLink size={16} />
              Website
            </a>
          )}
        </motion.div>

        {/* Image */}
        {project.image && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10"
          >
            <div className="overflow-hidden rounded-2xl border border-white/5">
              <Image
                src={project.image}
                alt={project.title}
                width={1200}
                height={600}
                className="w-full object-cover"
                priority
              />
            </div>
          </motion.div>
        )}

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 space-y-4"
        >
          {project.description.map((paragraph, i) => (
            <p key={i} className="text-muted-text leading-relaxed">
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* Achievement */}
        {project.achievement && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 rounded-xl border border-forest/20 bg-forest/5 p-5"
          >
            <p className="text-sm font-semibold text-forest mb-1">Key Achievement</p>
            <p className="text-muted-text">{project.achievement}</p>
          </motion.div>
        )}

        {/* Features */}
        {project.features && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8"
          >
            <h2 className="mb-4 text-xl font-bold">Features</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="glass flex items-center gap-3 rounded-lg p-3"
                >
                  <span className="h-2 w-2 flex-shrink-0 rounded-full bg-forest" />
                  <span className="text-sm text-muted-text">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-8"
        >
          <h2 className="mb-4 text-xl font-bold">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-mono text-sm text-muted-text"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
