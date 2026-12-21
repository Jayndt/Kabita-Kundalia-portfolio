"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import {
  EditorialReveal,
  ImageReveal,
  SectionHeader,
} from "./MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[#EFECE5]/65 border-y border-[#DDD8CE]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="01 · Biography"
          title="An International Academic Journey"
          subtitle="From doctoral research in Kolkata and radioactive ion beam experiments at CERN to gamma-driven nuclear astrophysics in Romania."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Biography Prose */}
          <div className="lg:col-span-6 space-y-6">
            {profile.biography.map((paragraph, idx) => (
              <EditorialReveal key={idx} delay={idx * 0.08}>
                <p
                  className={`text-base md:text-[17px] leading-[1.85] text-[#242424]/90 ${
                    idx === 0
                      ? "first-letter:font-serif first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-[#A18A69]"
                      : ""
                  }`}
                >
                  {paragraph}
                </p>
              </EditorialReveal>
            ))}

            {/* Institutional Affiliations */}
            <EditorialReveal delay={0.25} className="pt-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#77736D] mb-4">
                Institutional Affiliations
              </p>
              <div className="divide-y divide-[#DDD8CE] border-y border-[#DDD8CE]">
                {profile.institutions.map((inst) => (
                  <a
                    key={inst.name}
                    href={inst.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-sm hover:text-[#A18A69] transition-colors"
                  >
                    <div>
                      <span className="font-serif text-lg text-[#242424] group-hover:text-[#A18A69] transition-colors">
                        {inst.name}
                      </span>
                      <span className="block text-xs text-[#77736D] mt-0.5">
                        {inst.fullName}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-[#77736D] group-hover:text-[#A18A69] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    />
                  </a>
                ))}
              </div>
            </EditorialReveal>
          </div>

          {/* Asymmetric Dual Portrait Composition */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            <ImageReveal delay={0.1} className="sm:mt-10">
              <figure className="bg-[#F7F5F0] border border-[#DDD8CE] overflow-hidden">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/assets/portraits/kolkata-india-2024.jpg"
                    alt="Dr. Kabita Kundalia — Kolkata, India, 2024"
                    fill
                    sizes="(max-width: 640px) 90vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-4 py-3 border-t border-[#DDD8CE] flex items-center justify-between text-xs text-[#77736D]">
                  <span className="font-serif italic text-sm text-[#242424]">
                    Kolkata, India
                  </span>
                  <span className="tracking-[0.16em] uppercase text-[10px]">
                    2024
                  </span>
                </figcaption>
              </figure>
            </ImageReveal>

            <ImageReveal delay={0.2}>
              <figure className="bg-[#F7F5F0] border border-[#DDD8CE] overflow-hidden">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/assets/portraits/magurele-romania-2025.jpg"
                    alt="Dr. Kabita Kundalia — Magurele, Romania, 2025"
                    fill
                    sizes="(max-width: 640px) 90vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-4 py-3 border-t border-[#DDD8CE] flex items-center justify-between text-xs text-[#77736D]">
                  <span className="font-serif italic text-sm text-[#242424]">
                    Magurele, Romania
                  </span>
                  <span className="tracking-[0.16em] uppercase text-[10px]">
                    2025
                  </span>
                </figcaption>
              </figure>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
