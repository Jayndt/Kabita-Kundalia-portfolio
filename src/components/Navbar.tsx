"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Research", href: "#research" },
  { label: "Publications", href: "#publications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#F7F5F0]/92 backdrop-blur-md border-b border-[#DDD8CE]/80 py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#top"
            className="group flex items-baseline gap-2.5 focus:outline-none"
          >
            <span className="font-serif text-xl md:text-2xl tracking-tight text-[#242424] font-medium">
              Dr. Kabita Kundalia
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.22em] text-[#A18A69] group-hover:text-[#242424] transition-colors">
              PhD
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-[12px] uppercase tracking-[0.18em] text-[#77736D] hover:text-[#242424] transition-colors py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#A18A69] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 -mr-2 text-[#242424] hover:text-[#A18A69] transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A18A69] origin-left"
        />
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#F7F5F0] pt-24 px-8 pb-10 flex flex-col justify-between lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-5 border-t border-[#DDD8CE] pt-8"
            >
              {navItems.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-2 border-b border-[#DDD8CE]/60 font-serif text-3xl text-[#242424] hover:text-[#A18A69] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-widest text-[#77736D]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
            <div className="text-xs text-[#77736D] space-y-1">
              <p className="uppercase tracking-[0.2em] text-[#A18A69]">
                ELI-NP / IFIN-HH · Romania
              </p>
              <p>kabita.kundalia@eli-np.ro</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
