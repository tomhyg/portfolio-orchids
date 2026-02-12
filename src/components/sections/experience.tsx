"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, GraduationCap, Globe, Wrench } from "lucide-react";

interface TimelineItem {
  period: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  description: string[];
  website?: string;
  color: "green" | "orchid";
}

const timeline: TimelineItem[] = [
  {
    period: "2024 - 2025",
    title: "Hardware/Software Engineer",
    subtitle: "Medivietech",
    icon: Briefcase,
    description: [
      "Developed PULSAR smartwatch and BABYCAM surveillance system",
      "Led Nordic nRF5340 migration from ESP32-S3",
      "International collaboration with EMBRILL (India)",
      "Focus: Medical IoT devices and embedded systems",
    ],
    website: "https://medivietech.com",
    color: "green",
  },
  {
    period: "2020 - 2025",
    title: "Mechatronics Engineering Degree",
    subtitle: "ESME SUDRIA",
    icon: GraduationCap,
    description: [
      "Specialization: Biotechnology",
      "Key projects: Autonomous robot, color sorting system",
      "Strong foundation in electronics, mechanics, and software",
    ],
    color: "orchid",
  },
  {
    period: "2023",
    title: "International Exchange",
    subtitle: "UDESC, Brazil",
    icon: Globe,
    description: [
      "Developed TheSleepGuard sleep monitoring project",
      "HRV analysis and embedded sensor integration",
      "Cross-cultural engineering collaboration",
    ],
    color: "green",
  },
  {
    period: "Previous",
    title: "Project Management",
    subtitle: "Derichebourg Energie",
    icon: Wrench,
    description: [
      "Electrical renovation project management",
      "Technical coordination and planning",
    ],
    color: "orchid",
  },
];

function TimelineCard({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex w-full items-center ${
        isLeft ? "md:justify-start" : "md:justify-end"
      }`}
    >
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: 0.2, type: "spring" }}
        className={`absolute left-4 z-10 h-4 w-4 rounded-full border-2 md:left-1/2 md:-translate-x-1/2 ${
          item.color === "green"
            ? "border-forest bg-forest/30"
            : "border-orchid bg-orchid/30"
        }`}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`ml-12 w-full md:ml-0 md:w-[calc(50%-2rem)] ${
          isLeft ? "" : "md:ml-auto"
        }`}
      >
        <div className="glass group rounded-xl p-5 transition-all hover:border-forest/30">
          <div className="mb-3 flex items-center gap-3">
            <div
              className={`rounded-lg p-2 ${
                item.color === "green"
                  ? "bg-forest/10 text-forest"
                  : "bg-orchid/10 text-orchid"
              }`}
            >
              <item.icon size={18} />
            </div>
            <div>
              <span className="font-mono text-xs text-muted-text">
                {item.period}
              </span>
              <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
            </div>
          </div>

          <div className="mb-3 flex items-center gap-2">
            <span className="text-sm font-medium text-forest">
              {item.subtitle}
            </span>
            {item.website && (
              <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-text underline-offset-2 hover:text-orchid hover:underline"
              >
                website
              </a>
            )}
          </div>

          <ul className="space-y-1">
            {item.description.map((desc) => (
              <li
                key={desc}
                className="flex items-start gap-2 text-xs text-muted-text"
              >
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-forest/50" />
                {desc}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export function ExperienceSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="relative py-24 px-6" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-forest">
            EXPERIENCE
          </h2>
          <h3 className="text-3xl font-bold sm:text-4xl">
            My <span className="gradient-text">Journey</span>
          </h3>
        </motion.div>

        {/* Timeline line */}
        <div className="relative">
          <div className="absolute left-[22px] top-0 h-full w-px bg-gradient-to-b from-forest via-orchid/50 to-transparent md:left-1/2" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <TimelineCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
