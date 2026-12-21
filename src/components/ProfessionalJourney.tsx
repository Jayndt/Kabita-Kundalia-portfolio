"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { journeyMilestones } from "@/data/experience";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

export function ProfessionalJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="py-24 md:py-32 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="02 · Career & Education"
          title="Professional Journey"
          subtitle="Academic milestones spanning Kolkata, Geneva, and Magurele."
        />

        <div ref={containerRef} className="relative pl-6 md:pl-12">
          {/* Static background track */}
          <div
            className="absolute left-0 top-2 bottom-2 w-[1px] bg-[#DDD8CE]"
            aria-hidden="true"
          />
          {/* Animated accent progress line */}
          {!prefersReduced && (
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-0 top-2 w-[1.5px] bg-[#A18A69] origin-top"
              aria-hidden="true"
            />
          )}

          <div className="space-y-12 md:space-y-16">
            {journeyMilestones.map((item, idx) => (
              <EditorialReveal
                key={item.id}
                delay={idx * 0.06}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  className="absolute -left-[29px] md:-left-[53px] top-2 h-2.5 w-2.5 rounded-full border border-[#A18A69] bg-[#F7F5F0]"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 pb-10 border-b border-[#DDD8CE]/70">
                  <div className="lg:col-span-4 space-y-1.5">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#A18A69] font-medium">
                      {item.period}
                    </p>
                    <h3 className="font-serif text-2xl md:text-[1.65rem] text-[#242424] leading-snug">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[#77736D] flex items-center gap-1.5 pt-1">
                      <MapPin size={13} className="text-[#A18A69] shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium uppercase tracking-[0.12em] text-[#242424]">
                        {item.institution}
                      </p>
                      {item.link && (
                        <a
                          href={item.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-[#A18A69] hover:text-[#242424] transition-colors"
                        >
                          <span>{item.link.label}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                    <p className="text-[15.5px] leading-relaxed text-[#77736D]">
                      {item.description}
                    </p>
                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="pt-2 space-y-1.5">
                        {item.highlights.map((hl, i) => (
                          <li
                            key={i}
                            className="text-sm text-[#242424]/85 flex items-start gap-2.5"
                          >
                            <span className="mt-2 h-1 w-1 rounded-full bg-[#A18A69] shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
