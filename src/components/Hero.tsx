"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, FileText } from "lucide-react";
import { profile } from "@/data/profile";

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden"
    >
      {/* Subtle editorial grid lines */}
      <div
        className="pointer-events-none absolute inset-0 max-w-7xl mx-auto px-6 md:px-12"
        aria-hidden="true"
      >
        <div className="h-full border-x border-[#DDD8CE]/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#A18A69] font-medium"
            >
              <span className="h-[1px] w-8 bg-[#A18A69]" aria-hidden="true" />
              <span>{profile.designation}</span>
              <span className="text-[#DDD8CE]">•</span>
              <span>{profile.institution}, Romania</span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif text-[3.25rem] sm:text-[4.5rem] md:text-[5.25rem] lg:text-[5.75rem] font-normal leading-[0.98] tracking-[-0.02em] text-[#242424]"
            >
              Dr. Kabita{" "}
              <span className="block italic font-light text-[#242424]/90">
                Kundalia
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#77736D]"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Institutional metadata strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pt-2 border-t border-[#DDD8CE] grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl text-sm"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D]">
                  Current Appointment
                </p>
                <p className="mt-1 text-[#242424] font-medium">
                  {profile.department}
                </p>
                <p className="text-[#77736D]">
                  ELI-NP / IFIN-HH · Magurele, Romania
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D]">
                  Doctorate
                </p>
                <p className="mt-1 text-[#242424] font-medium">
                  {profile.phdDegree}
                </p>
                <p className="text-[#77736D]">
                  {profile.phdInstitution} ({profile.phdAffiliation})
                </p>
              </div>
            </motion.div>

            {/* Action CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-2.5 bg-[#242424] text-[#F7F5F0] px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-[#A18A69] transition-colors duration-300"
              >
                <span>Explore Profile</span>
                <ArrowDownRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                />
              </a>

              <a
                href={profile.thesisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#DDD8CE] bg-[#EFECE5]/60 text-[#242424] px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-[#A18A69] hover:text-[#A18A69] transition-colors duration-300"
              >
                <FileText size={14} />
                <span>PhD Thesis</span>
              </a>
            </motion.div>
          </div>

          {/* Right Portrait Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.96, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative offset frame */}
              <div
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[#DDD8CE] pointer-events-none"
                aria-hidden="true"
              />
              <figure className="relative bg-[#EFECE5] border border-[#DDD8CE] overflow-hidden">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/assets/portraits/prague-vysehrad-2025.jpg"
                    alt="Dr. Kabita Kundalia at Vyšehrad, Prague, 2025"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="px-5 py-3.5 border-t border-[#DDD8CE] bg-[#F7F5F0] flex items-center justify-between text-xs text-[#77736D]">
                  <span className="font-serif italic text-sm text-[#242424]">
                    Vyšehrad, Prague
                  </span>
                  <span className="tracking-[0.18em] uppercase text-[10px]">
                    2025
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
