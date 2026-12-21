"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, FileDown } from "lucide-react";
import { phdThesis, researchTopics } from "@/data/research";
import {
  EditorialReveal,
  ImageReveal,
  SectionHeader,
} from "./MotionPrimitives";

const researchPhotos = [
  {
    src: "/assets/research/npa-xii-conference.jpg",
    caption: "NPA-XII",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/assets/research/presentation.jpg",
    caption: "Presentation",
    aspect: "aspect-[16/10]",
  },
];

export function Research() {
  return (
    <section
      id="research"
      className="py-24 md:py-32 bg-[#EFECE5]/65 border-y border-[#DDD8CE]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="03 · Research & Expertise"
          title="Experimental Nuclear Astrophysics"
          subtitle="Investigating stellar nucleosynthesis, charged-particle reactions, and detector instrumentation across HIE-ISOLDE (CERN) and ELI-NP (Romania)."
        />

        {/* PhD Thesis Editorial Feature */}
        <EditorialReveal className="mb-16 bg-[#F7F5F0] border border-[#DDD8CE] p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#A18A69] font-medium">
                Doctoral Dissertation
              </p>
              <h3 className="font-serif text-3xl md:text-4xl text-[#242424] leading-tight">
                {phdThesis.title}
              </h3>
              <p className="text-sm font-serif italic text-[#77736D] leading-relaxed">
                {phdThesis.subtitle}
              </p>
              <div className="pt-3">
                <a
                  href={phdThesis.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#242424] text-[#F7F5F0] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#A18A69] transition-colors duration-300"
                >
                  <FileDown size={14} />
                  <span>Download Thesis</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-[15.5px] leading-[1.85] text-[#242424]/85">
                {phdThesis.abstract}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Four Research Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
          {researchTopics.map((topic, idx) => (
            <EditorialReveal
              key={topic.id}
              delay={idx * 0.07}
              className="bg-[#F7F5F0] border border-[#DDD8CE] p-7 md:p-9 flex flex-col justify-between hover:border-[#A18A69]/70 transition-colors duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#A18A69]">
                    0{idx + 1} · Research Focus
                  </span>
                </div>
                <h3 className="font-serif text-2xl md:text-[1.75rem] text-[#242424] leading-snug">
                  {topic.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.14em] text-[#77736D]">
                  {topic.subtitle}
                </p>
                <p className="text-[15px] leading-[1.8] text-[#77736D] pt-1">
                  {topic.summary}
                </p>
              </div>

              {topic.reference && (
                <div className="pt-6 mt-6 border-t border-[#DDD8CE]">
                  <a
                    href={topic.reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#242424] hover:text-[#A18A69] transition-colors"
                  >
                    <span>Published in: {topic.reference.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                </div>
              )}
            </EditorialReveal>
          ))}
        </div>

        {/* Research & Conference Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {researchPhotos.map((photo, idx) => (
            <ImageReveal key={photo.src} delay={idx * 0.1}>
              <figure className="bg-[#F7F5F0] border border-[#DDD8CE] overflow-hidden">
                <div className={`relative ${photo.aspect} w-full overflow-hidden`}>
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 768px) 95vw, 45vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-5 py-3.5 border-t border-[#DDD8CE] flex items-center justify-between">
                  <span className="font-serif italic text-base text-[#242424]">
                    {photo.caption}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#77736D]">
                    Research &amp; Conferences
                  </span>
                </figcaption>
              </figure>
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
