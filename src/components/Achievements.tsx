"use client";

import React from "react";
import { Award, ArrowUpRight, Mic } from "lucide-react";
import { achievements, conferences } from "@/data/achievements";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24 md:py-32 bg-[#EFECE5]/65 border-y border-[#DDD8CE]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="05 · Distinctions & Symposia"
          title="Achievements & Conferences"
          subtitle="Academic recognitions, international grants, and invited or contributed presentations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left: Academic Achievements */}
          <div className="lg:col-span-5 space-y-6">
            <EditorialReveal>
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#DDD8CE]">
                <Award size={16} className="text-[#A18A69]" />
                <h3 className="text-xs uppercase tracking-[0.22em] text-[#242424] font-medium">
                  Academic Achievements
                </h3>
              </div>
            </EditorialReveal>

            <div className="space-y-4">
              {achievements.map((item, idx) => (
                <EditorialReveal
                  key={item.id}
                  delay={idx * 0.06}
                  className="bg-[#F7F5F0] border border-[#DDD8CE] p-6 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#A18A69]">
                      {item.year}
                    </span>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#77736D] hover:text-[#A18A69] transition-colors"
                      >
                        <span>Details</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                  <h4 className="font-serif text-xl text-[#242424]">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#77736D]">
                    {item.detail}
                  </p>
                </EditorialReveal>
              ))}
            </div>
          </div>

          {/* Right: Attended Conferences */}
          <div className="lg:col-span-7 space-y-6">
            <EditorialReveal>
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#DDD8CE]">
                <Mic size={16} className="text-[#A18A69]" />
                <h3 className="text-xs uppercase tracking-[0.22em] text-[#242424] font-medium">
                  Attended Conferences &amp; Presentations ({conferences.length})
                </h3>
              </div>
            </EditorialReveal>

            <div className="divide-y divide-[#DDD8CE] border-b border-[#DDD8CE]">
              {conferences.map((conf, idx) => (
                <EditorialReveal
                  key={conf.id}
                  delay={idx * 0.04}
                  className="py-5 space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#A18A69]">
                      {conf.dates}
                    </span>
                    <span className="text-xs text-[#77736D]">
                      {conf.location}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-serif text-xl md:text-[1.35rem] text-[#242424] leading-snug">
                      {conf.name}
                    </h4>
                    {conf.link && (
                      <a
                        href={conf.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${conf.name}`}
                        className="text-[#77736D] hover:text-[#A18A69] shrink-0 mt-1 transition-colors"
                      >
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>

                  <p className="text-xs uppercase tracking-[0.12em] text-[#77736D]">
                    {conf.institution}
                  </p>

                  <ul className="pt-1.5 space-y-1">
                    {conf.presentations.map((pres, pIdx) => (
                      <li
                        key={pIdx}
                        className="text-sm text-[#242424]/85 flex items-baseline gap-2"
                      >
                        <span className="text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border border-[#DDD8CE] bg-[#F7F5F0] text-[#77736D] shrink-0">
                          {pres.type}
                        </span>
                        <span>{pres.title}</span>
                      </li>
                    ))}
                  </ul>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
