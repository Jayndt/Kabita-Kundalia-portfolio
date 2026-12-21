"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function EditorialReveal({
  children,
  delay = 0,
  className = "",
  y = 20,
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y: Math.min(y, 12) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function ImageReveal({
  children,
  delay = 0.05,
  className = "",
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.95, scale: 0.985 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className = "",
}: SectionHeaderProps) {
  return (
    <EditorialReveal className={`mb-12 md:mb-16 ${className}`}>
      <div className="flex items-center gap-4 mb-4">
        <span className="h-[1px] w-8 bg-[#A18A69]" aria-hidden="true" />
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#A18A69] font-medium">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.25rem] font-normal leading-[1.08] tracking-[-0.015em] text-[#242424]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base md:text-[17px] leading-relaxed text-[#77736D]">
          {subtitle}
        </p>
      )}
    </EditorialReveal>
  );
}
