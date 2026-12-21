"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import {
  galleryPhotos,
  beyondAcademics,
  bookAndMovieCovers,
} from "@/data/gallery";
import {
  EditorialReveal,
  ImageReveal,
  SectionHeader,
} from "./MotionPrimitives";

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryPhotos.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="06 · International Journey &amp; Gallery"
          title="Places, Conferences &amp; Beyond"
          subtitle="Original photographs across Prague, Kolkata, Magurele, and Cluj-Napoca, alongside creative writing, poetry, and cultural inspirations."
        />

        {/* Editorial Asymmetric Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-24">
          {galleryPhotos.map((photo, idx) => {
            const isPortrait = photo.height > photo.width;
            return (
              <ImageReveal
                key={photo.id}
                delay={idx * 0.05}
                className={idx === 3 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <figure className="group bg-[#EFECE5]/60 border border-[#DDD8CE] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${photo.caption} in full screen`}
                    className="block w-full text-left cursor-zoom-in"
                  >
                    <div
                      className={`relative w-full overflow-hidden ${
                        idx === 3
                          ? "aspect-[16/10]"
                          : isPortrait
                          ? "aspect-[4/5]"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.caption}
                        fill
                        sizes={
                          idx === 3
                            ? "(max-width: 1024px) 95vw, 60vw"
                            : "(max-width: 640px) 95vw, 30vw"
                        }
                        className={`object-cover ${
                          isPortrait ? "object-top" : "object-center"
                        } transition-transform duration-700 group-hover:scale-[1.03]`}
                      />
                      <span className="absolute top-3 right-3 p-2 bg-[#F7F5F0]/85 text-[#242424] opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-[#DDD8CE]">
                        <Expand size={14} />
                      </span>
                    </div>
                  </button>
                  <figcaption className="px-5 py-3.5 border-t border-[#DDD8CE] bg-[#F7F5F0] flex items-center justify-between gap-4">
                    <span className="font-serif italic text-base text-[#242424]">
                      {photo.caption}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#77736D] shrink-0">
                      {photo.year}
                    </span>
                  </figcaption>
                </figure>
              </ImageReveal>
            );
          })}
        </div>

        {/* Beyond Academics ("More About Me") */}
        <EditorialReveal className="pt-12 border-t border-[#DDD8CE]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#A18A69] mb-2">
                More About Me
              </p>
              <h3 className="font-serif text-3xl md:text-4xl text-[#242424]">
                Writing, Cinema &amp; Creative Pursuits
              </h3>
            </div>
            <p className="text-sm text-[#77736D] max-w-md">
              A poet in leisure, self-published writer, traveler, and reader beyond the laboratory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {beyondAcademics.map((item) => (
              <div
                key={item.id}
                className="bg-[#EFECE5]/55 border border-[#DDD8CE] flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#DDD8CE]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 95vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h4 className="font-serif text-xl text-[#242424]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#77736D]">{item.subtitle}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  {item.links ? (
                    <div className="flex flex-col gap-2 border-t border-[#DDD8CE] pt-3">
                      {item.links.map((lk) => (
                        <a
                          key={lk.url + lk.label}
                          href={lk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#242424] hover:text-[#A18A69] transition-colors"
                        >
                          <span>{lk.label}</span>
                          <ArrowUpRight
                            size={13}
                            className="text-[#77736D] group-hover:text-[#A18A69]"
                          />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#77736D] border-t border-[#DDD8CE] pt-3">
                      {item.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Books & Cinema Covers Archive Strip */}
          <div className="mt-10 bg-[#EFECE5]/45 border border-[#DDD8CE] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#77736D]">
                Books, Films &amp; Series That Inspired Me
              </p>
              <a
                href="https://fable.co/list/7df912d9-16f3-47f5-b1ce-f5f1a3f1e250/share"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#A18A69] hover:text-[#242424] transition-colors"
              >
                <span>Open Fable Reading List</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-16 gap-2.5">
              {bookAndMovieCovers.map((cover) => (
                <div
                  key={cover.id}
                  className="relative aspect-[2/3] border border-[#DDD8CE] bg-[#F7F5F0] overflow-hidden"
                >
                  <Image
                    src={cover.src}
                    alt={`${cover.type} inspiration`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
            className="fixed inset-0 z-50 bg-[#181715]/94 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 p-2.5 text-[#F7F5F0]/80 hover:text-white border border-[#F7F5F0]/20 transition-colors"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photograph"
              className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 p-3 text-[#F7F5F0]/80 hover:text-white border border-[#F7F5F0]/20 transition-colors"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photograph"
              className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 p-3 text-[#F7F5F0]/80 hover:text-white border border-[#F7F5F0]/20 transition-colors"
            >
              <ChevronRight size={22} />
            </button>

            <div
              className="relative max-w-4xl w-full max-h-[78vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[68vh]">
                <Image
                  src={galleryPhotos[lightboxIndex].src}
                  alt={galleryPhotos[lightboxIndex].caption}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 text-center space-y-1">
                <p className="font-serif italic text-xl text-[#F7F5F0]">
                  {galleryPhotos[lightboxIndex].caption}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#A18A69]">
                  {galleryPhotos[lightboxIndex].location} ·{" "}
                  {lightboxIndex + 1} / {galleryPhotos.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
