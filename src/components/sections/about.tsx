"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Cpu, Heart, Music, Briefcase } from "lucide-react";

export function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="relative py-24 px-6" ref={ref}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-forest">
            ABOUT ME
          </h2>
          <h3 className="mb-12 text-3xl font-bold sm:text-4xl">
            Bridging <span className="gradient-text">Hardware</span> &{" "}
            <span className="gradient-text">Software</span>
          </h3>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4 text-muted-text leading-relaxed"
          >
            <p>
              I&apos;m a <span className="text-foreground font-medium">24-year-old mechatronics engineer</span> graduated
              from <span className="text-forest">ESME SUDRIA</span> (2025), with a specialization in biotechnology.
            </p>
            <p>
              I specialize in <span className="text-foreground font-medium">embedded systems</span> and{" "}
              <span className="text-foreground font-medium">IoT development</span>, building connected
              medical devices from PCB design to firmware and mobile apps.
            </p>
            <p>
              Currently freelancing and actively seeking permanent positions in{" "}
              <span className="text-orchid">embedded systems</span>,{" "}
              <span className="text-orchid">robotics</span>, and{" "}
              <span className="text-orchid">IoT</span>.
            </p>
          </motion.div>

          {/* Interest cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Cpu, label: "Embedded Systems", desc: "Innovation" },
              { icon: Heart, label: "Meditation", desc: "Mindfulness" },
              { icon: Music, label: "House Music", desc: "Production" },
              { icon: Briefcase, label: "Freelance", desc: "Available" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                whileHover={{ scale: 1.03, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="glass flex flex-col items-center gap-2 rounded-xl p-5 text-center transition-colors hover:border-forest/30"
              >
                <item.icon className="text-forest" size={24} />
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
                <span className="text-xs text-muted-text">{item.desc}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
