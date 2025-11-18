"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-primary/10 pt-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-40 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl opacity-40 animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-accent/10 rounded-full blur-3xl opacity-30" />
      </div>

      {/* <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        
        <div className="mb-8 inline-flex items-center justify-center">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-secondary p-1 shadow-lg shadow-primary/50">
            <div className="w-full h-full rounded-xl bg-background flex items-center justify-center">
              <span className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">CD</span>
            </div>
          </div>
        </div> */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Logo */}
        <div className="mb-8 inline-flex items-center justify-center">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-secondary p-1 shadow-lg shadow-primary/50">
            <div className="w-full h-full rounded-xl bg-background flex items-center justify-center overflow-hidden">
              <img
                src="/logo-icon.png"
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Building Powerful Digital Experiences
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-foreground/80 mb-10 text-balance max-w-3xl mx-auto leading-relaxed">
          We craft world-class websites, mobile apps, and digital products for
          businesses that want to stand out.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 text-base px-8 py-6"
          >
            Start Your Project
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary/50 hover:border-primary text-base px-8 py-6"
          >
            View Portfolio
          </Button>
        </div>

        {/* Floating service badges */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {["Web Dev", "App Dev", "UI/UX"].map((service) => (
            <div
              key={service}
              className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm text-sm font-medium text-foreground/80 hover:border-primary/60 transition-all"
            >
              {service}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-primary/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
