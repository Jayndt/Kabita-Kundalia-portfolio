"use client";

import React, { useState, useMemo } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { publications, PublicationCategory } from "@/data/publications";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

type FilterKey = "all" | "journal" | PublicationCategory;

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Works" },
  { key: "journal", label: "Journal Articles" },
  { key: "journal-first", label: "First Author" },
  { key: "conference", label: "Conference Proceedings" },
  { key: "report", label: "Activity Reports" },
];

export function Publications() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return publications.filter((pub) => {
      const matchesFilter =
        activeFilter === "all"
          ? true
          : activeFilter === "journal"
          ? pub.category === "journal-first" || pub.category === "journal-coauthor"
          : pub.category === activeFilter;

      if (!matchesFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        String(pub.year).includes(q)
      );
    });
  }, [activeFilter, query]);

  return (
    <section id="publications" className="py-24 md:py-32 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="04 · Bibliography"
          title="Selected Publications"
          subtitle="Peer-reviewed journal articles, DAE & EPJ conference proceedings, and collaboration activity reports (2019–2026)."
        />

        {/* Filter & Search Bar */}
        <EditorialReveal className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#DDD8CE]">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const isActive = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors duration-200 ${
                    isActive
                      ? "bg-[#242424] text-[#F7F5F0] border-[#242424]"
                      : "bg-transparent text-[#77736D] border-[#DDD8CE] hover:border-[#A18A69] hover:text-[#242424]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77736D]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by title, author, year..."
              aria-label="Search publications"
              className="w-full pl-9 pr-4 py-2 text-sm bg-[#EFECE5]/60 border border-[#DDD8CE] text-[#242424] placeholder:text-[#77736D] focus:outline-none focus:border-[#A18A69]"
            />
          </div>
        </EditorialReveal>

        {/* Count indicator */}
        <p className="text-xs uppercase tracking-[0.2em] text-[#77736D] mb-6">
          Showing {filtered.length} of {publications.length} documented works
        </p>

        {/* Publications List */}
        <div className="divide-y divide-[#DDD8CE] border-t border-b border-[#DDD8CE]">
          {filtered.map((pub) => {
            const badge =
              pub.category === "journal-first"
                ? "First Author · Journal"
                : pub.category === "journal-coauthor"
                ? "Journal Article"
                : pub.category === "conference"
                ? "Conference Proceeding"
                : "Activity Report";

            return (
              <article
                key={pub.id}
                className="group py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline hover:bg-[#EFECE5]/45 px-2 -mx-2 transition-colors"
              >
                <div className="md:col-span-2 flex md:flex-col items-center md:items-start justify-between gap-2">
                  <span className="font-serif text-2xl text-[#242424]">
                    {pub.year}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#A18A69]">
                    {badge}
                  </span>
                </div>

                <div className="md:col-span-8 space-y-1.5">
                  <h3 className="font-serif text-xl md:text-[1.4rem] text-[#242424] leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-[#77736D] leading-relaxed">
                    {pub.authors}
                  </p>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#242424]/75 pt-0.5">
                    {pub.venue}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end items-center pt-2 md:pt-0">
                  {pub.url ? (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#242424] hover:text-[#A18A69] border-b border-[#DDD8CE] hover:border-[#A18A69] pb-0.5 transition-colors"
                    >
                      <span>View Paper</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#77736D]">
                      Archive
                    </span>
                  )}
                </div>
              </article>
            );
          })}

          {filtered.length === 0 && (
            <div className="py-16 text-center text-sm text-[#77736D]">
              No publications match your current filter.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
