"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const categories = [
  {
    name: "Languages",
    items: ["C/C++", "Python", "Dart", "TypeScript"],
  },
  {
    name: "Embedded",
    items: ["ESP32-S3", "Nordic nRF5340", "FreeRTOS", "RTOS"],
  },
  {
    name: "Hardware",
    items: ["PCB Design", "KiCad", "Altium", "Circuit Design"],
  },
  {
    name: "Software",
    items: ["Qt/QML", "Flutter", "React", "Next.js"],
  },
  {
    name: "IoT",
    items: ["BLE", "WiFi", "MQTT", "LoRa"],
  },
  {
    name: "Tools",
    items: ["Git", "VS Code", "MATLAB", "ROS"],
  },
];

export function TechStackSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="tech" className="relative py-24 px-6" ref={ref}>
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest/5 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-forest">
            TECH STACK
          </h2>
          <h3 className="text-3xl font-bold sm:text-4xl">
            Tools &amp; <span className="gradient-text">Technologies</span>
          </h3>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="glass rounded-xl p-5"
            >
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-forest">
                {cat.name}
              </h4>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: catIdx * 0.1 + i * 0.05 + 0.3 }}
                    whileHover={{
                      scale: 1.08,
                      y: -3,
                      transition: { type: "spring", stiffness: 400 },
                    }}
                    className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-muted-text transition-colors hover:border-forest/40 hover:text-forest"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Domain tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {["Embedded Systems", "IoT", "Robotics", "MedTech"].map((domain) => (
            <span
              key={domain}
              className="rounded-full border border-orchid/20 bg-orchid/5 px-4 py-1.5 text-sm text-orchid"
            >
              {domain}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
