"use client";

import { Github, Linkedin, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="flex items-center gap-1 text-xs text-muted-text">
          &copy; {new Date().getFullYear()} Tom HUYGHE. Built with{" "}
          <Heart size={12} className="text-orchid" /> and Next.js
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/tomhyg"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-text transition-colors hover:text-forest"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/tom-huyghe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-text transition-colors hover:text-forest"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
