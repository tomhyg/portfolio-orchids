"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SparklesCore } from "@/components/ui/sparkles";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  Briefcase,
} from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:tom.huyghe@example.com?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.email}`;
    window.open(mailtoLink);
  };

  return (
    <section id="contact" className="relative py-24 px-6" ref={ref}>
      {/* Sparkle background */}
      <div className="pointer-events-none absolute inset-0">
        <SparklesCore
          id="contact-sparkles"
          background="transparent"
          minSize={0.3}
          maxSize={0.8}
          particleDensity={30}
          particleColor="#ffbbe0"
          speed={0.3}
          className="h-full w-full"
        />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h2 className="mb-2 font-mono text-sm tracking-widest text-forest">
            CONTACT
          </h2>
          <h3 className="text-3xl font-bold sm:text-4xl">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h3>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Status badge */}
            <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-forest" />
              </span>
              <span className="text-sm text-forest">
                Open to permanent positions
              </span>
            </div>

            <p className="text-muted-text leading-relaxed">
              Seeking opportunities in{" "}
              <span className="text-foreground font-medium">
                embedded systems
              </span>
              ,{" "}
              <span className="text-foreground font-medium">IoT</span>, and{" "}
              <span className="text-foreground font-medium">robotics</span>.
              Also available for freelance projects.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  label: "Bruay-la-Buissiere, France",
                },
                {
                  icon: Github,
                  label: "github.com/tomhyg",
                  href: "https://github.com/tomhyg",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn Profile",
                  href: "https://linkedin.com/in/tom-huyghe",
                },
                {
                  icon: Mail,
                  label: "Contact via email",
                  href: "mailto:tom.huyghe@example.com",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="rounded-lg bg-forest/10 p-2 text-forest">
                    <item.icon size={16} />
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-text transition-colors hover:text-forest"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-sm text-muted-text">
                      {item.label}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Freelance info */}
            <div className="glass rounded-xl p-4">
              <div className="mb-2 flex items-center gap-2">
                <Briefcase size={16} className="text-orchid" />
                <span className="text-sm font-medium text-orchid">
                  Freelance
                </span>
              </div>
              <p className="font-mono text-xs text-muted-text">
                Micro-entreprise SIRET: 99486587100010
              </p>
              <p className="font-mono text-xs text-muted-text">
                Rate: 350&euro;/day
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="glass space-y-4 rounded-xl p-6">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-text">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-text/50 focus:border-forest/50"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-text">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-text/50 focus:border-forest/50"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-text">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-text/50 focus:border-forest/50"
                  placeholder="Tell me about your project..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-forest to-forest/80 px-6 py-3 text-sm font-medium text-white transition-all hover:shadow-[0_0_30px_rgba(6,105,36,0.3)]"
              >
                Send Message
                <Send
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
