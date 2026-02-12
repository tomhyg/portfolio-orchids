"use client";

import { useEffect, useId, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

interface SparklesCoreProps {
  id?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
  className?: string;
}

export function SparklesCore({
  id,
  background = "transparent",
  minSize = 0.6,
  maxSize = 1.4,
  speed = 1,
  particleColor = "#066924",
  particleDensity = 100,
  className,
}: SparklesCoreProps) {
  const [init, setInit] = useState(false);
  const generatedId = useId();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const options: ISourceOptions = {
    background: { color: { value: background } },
    fullScreen: { enable: false },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "grab" },
      },
      modes: {
        grab: { distance: 140, links: { opacity: 0.2 } },
      },
    },
    particles: {
      color: { value: particleColor },
      links: { enable: false },
      move: {
        enable: true,
        speed: { min: 0.1, max: speed },
        direction: "none",
        outModes: { default: "out" },
      },
      number: {
        density: { enable: true },
        value: particleDensity,
      },
      opacity: {
        value: { min: 0.1, max: 0.5 },
        animation: { enable: true, speed: 1, startValue: "random" },
      },
      size: {
        value: { min: minSize, max: maxSize },
      },
      shape: { type: "circle" },
    },
    detectRetina: true,
  };

  if (!init) return null;

  return (
    <Particles
      id={id || generatedId}
      className={className}
      options={options}
    />
  );
}
