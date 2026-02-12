"use client";

import { motion } from "framer-motion";
import { SparklesCore } from "@/components/ui/sparkles";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

const techBadges = [
  "ESP32-S3",
  "Nordic nRF5340",
  "C++",
  "Qt/QML",
  "FreeRTOS",
  "PCB Design",
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Sparkles background */}
      <div className="absolute inset-0">
        <SparklesCore
          id="hero-sparkles"
          background="transparent"
          minSize={0.6}
          maxSize={2}
          particleDensity={180}
          particleColor="#d1d0e1"
          speed={1.2}
          className="h-full w-full"
        />
      </div>

      {/* Gradient orbs */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-forest/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-orchid/10 blur-[120px]" />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="mb-6"
        >
          <Image
            src="/images/logo.jpg"
            alt="Tom HUYGHE Logo"
            width={120}
            height={120}
            className="rounded-2xl"
            priority
          />
        </motion.div>

        {/* Small intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 font-mono text-sm tracking-widest text-forest"
        >
          HELLO, I&apos;M
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-4 text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl"
        >
          <span className="text-foreground">Tom </span>
          <span className="gradient-text">HUYGHE</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8 max-w-xl text-lg text-muted-text sm:text-xl"
        >
          Hardware/Software Engineer | Embedded Systems &amp; IoT
        </motion.p>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-10 flex flex-wrap justify-center gap-3"
        >
          {techBadges.map((badge, i) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.08 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs text-muted-text backdrop-blur-sm transition-colors hover:border-forest/50 hover:text-forest"
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex gap-4"
        >
          <a
            href="#projects"
            className="group relative overflow-hidden rounded-full bg-forest px-8 py-3 text-sm font-medium text-background transition-all hover:shadow-[0_0_30px_rgba(209,208,225,0.4)]"
          >
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-forest to-orchid/50 transition-transform duration-300 group-hover:translate-x-0" />
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/10 px-8 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:border-orchid/50 hover:text-orchid hover:shadow-[0_0_30px_rgba(86,97,41,0.2)]"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-muted-text" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
