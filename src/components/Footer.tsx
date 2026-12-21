"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#F7F5F0] border-t border-[#DDD8CE] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <p className="font-serif text-2xl text-[#242424]">
            {profile.name}
          </p>
          <p className="text-xs uppercase tracking-[0.18em] text-[#77736D]">
            {profile.designation} · {profile.institution}, {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.16em] text-[#77736D]">
          <a href="#about" className="hover:text-[#242424] transition-colors">
            About
          </a>
          <a href="#research" className="hover:text-[#242424] transition-colors">
            Research
          </a>
          <a
            href="#publications"
            className="hover:text-[#242424] transition-colors"
          >
            Publications
          </a>
          <a href="#gallery" className="hover:text-[#242424] transition-colors">
            Gallery
          </a>
          <a href="#contact" className="hover:text-[#242424] transition-colors">
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#DDD8CE] text-xs uppercase tracking-[0.18em] text-[#242424] hover:border-[#A18A69] hover:text-[#A18A69] transition-colors"
        >
          <span>Top</span>
          <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
}
