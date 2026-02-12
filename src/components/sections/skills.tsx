"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Cpu,
  Wifi,
  CircuitBoard,
  Timer,
  Monitor,
  Radio,
  Bug,
  HeartPulse,
} from "lucide-react";

const skills = [
  {
    icon: Cpu,
    title: "Embedded Systems Development",
    desc: "ESP32-S3, Nordic nRF5340, bare-metal & RTOS firmware",
  },
  {
    icon: Wifi,
    title: "IoT Device Engineering",
    desc: "End-to-end connected device development, cloud integration",
  },
  {
    icon: CircuitBoard,
    title: "PCB Design & Prototyping",
    desc: "KiCad, Altium, schematic capture, layout & manufacturing",
  },
  {
    icon: Timer,
    title: "Real-time Programming",
    desc: "FreeRTOS, RTOS task scheduling, interrupt handling",
  },
  {
    icon: Monitor,
    title: "Qt/QML Development",
    desc: "Cross-platform desktop and embedded UI applications",
  },
  {
    icon: Radio,
    title: "Wireless Communication",
    desc: "BLE, WiFi, MQTT, LoRa protocol implementation",
  },
  {
    icon: Bug,
    title: "Problem Solving",
    desc: "FIFO data loss resolution, SPI bus conflict debugging",
  },
  {
    icon: HeartPulse,
    title: "Medical Device Development",
    desc: "Clinical-grade sensor integration, patient validation",
  },
];

export function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="relative py-24 px-6" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-forest">
            SKILLS
          </h2>
          <h3 className="text-3xl font-bold sm:text-4xl">
            Core <span className="gradient-text">Expertise</span>
          </h3>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{
                scale: 1.04,
                y: -6,
                transition: { type: "spring", stiffness: 300 },
              }}
              className="glass group cursor-default rounded-xl p-5 transition-all hover:border-forest/30 hover:shadow-[0_0_30px_rgba(209,208,225,0.1)]"
            >
              <div className="mb-3 inline-flex rounded-lg bg-forest/10 p-2.5 text-forest transition-colors group-hover:bg-forest/20">
                <skill.icon size={22} />
              </div>
              <h4 className="mb-1 text-sm font-semibold text-foreground">
                {skill.title}
              </h4>
              <p className="text-xs leading-relaxed text-muted-text">
                {skill.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
