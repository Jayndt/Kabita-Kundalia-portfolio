"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { EditorialReveal, SectionHeader } from "./MotionPrimitives";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const copyAddress = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim()}`
    );
    window.location.href = `mailto:${profile.emails.primary}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#EFECE5]/65 border-t border-[#DDD8CE]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          eyebrow="07 · Connections &amp; Inquiries"
          title="Get in Touch"
          subtitle="For academic collaborations, publication inquiries, conference invitations, or general correspondence."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left: Verified Emails & External Profiles */}
          <div className="lg:col-span-6 space-y-10">
            <EditorialReveal className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#A18A69] font-medium">
                Verified Email Addresses
              </p>

              <div className="space-y-3">
                {[
                  {
                    label: "Institutional · ELI-NP",
                    address: profile.emails.primary,
                  },
                  {
                    label: "Personal / Academic",
                    address: profile.emails.secondary,
                  },
                ].map((item) => (
                  <div
                    key={item.address}
                    className="bg-[#F7F5F0] border border-[#DDD8CE] p-5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#77736D]">
                        {item.label}
                      </p>
                      <a
                        href={`mailto:${item.address}`}
                        className="mt-1 inline-flex items-center gap-2 font-serif text-xl md:text-2xl text-[#242424] hover:text-[#A18A69] transition-colors"
                      >
                        <Mail size={16} className="text-[#A18A69]" />
                        <span>{item.address}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyAddress(item.address)}
                      aria-label={`Copy ${item.address}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] border border-[#DDD8CE] text-[#77736D] hover:text-[#242424] hover:border-[#A18A69] transition-colors"
                    >
                      {copiedEmail === item.address ? (
                        <>
                          <Check size={12} className="text-[#A18A69]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </EditorialReveal>

            {/* Professional Connections */}
            <EditorialReveal delay={0.1} className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#A18A69] font-medium">
                Professional &amp; Creative Profiles
              </p>

              <div className="divide-y divide-[#DDD8CE] border-y border-[#DDD8CE]">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-3.5 hover:bg-[#F7F5F0]/60 px-2 -mx-2 transition-colors"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-xl text-[#242424] group-hover:text-[#A18A69] transition-colors">
                        {link.label}
                      </span>
                      <span className="text-xs text-[#77736D]">
                        {link.handle}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-[#77736D] group-hover:text-[#A18A69] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                ))}
              </div>
            </EditorialReveal>
          </div>

          {/* Right: Editorial Inquiry Form */}
          <EditorialReveal delay={0.15} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="bg-[#F7F5F0] border border-[#DDD8CE] p-7 md:p-10 space-y-6"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#A18A69] mb-1">
                  Direct Correspondence
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-[#242424]">
                  Compose an Inquiry
                </h3>
                <p className="text-xs text-[#77736D] mt-1">
                  Opens your default email client addressed to{" "}
                  <span className="text-[#242424]">
                    {profile.emails.primary}
                  </span>
                  .
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#77736D] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Prof. / Dr. / Name"
                    className="w-full px-4 py-3 text-sm bg-[#EFECE5]/50 border border-[#DDD8CE] text-[#242424] placeholder:text-[#77736D]/60 focus:outline-none focus:border-[#A18A69]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#77736D] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Research collaboration, publication inquiry..."
                    className="w-full px-4 py-3 text-sm bg-[#EFECE5]/50 border border-[#DDD8CE] text-[#242424] placeholder:text-[#77736D]/60 focus:outline-none focus:border-[#A18A69]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#77736D] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full px-4 py-3 text-sm bg-[#EFECE5]/50 border border-[#DDD8CE] text-[#242424] placeholder:text-[#77736D]/60 focus:outline-none focus:border-[#A18A69] resize-y"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#242424] text-[#F7F5F0] px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-[#A18A69] transition-colors duration-300"
              >
                <Send size={13} />
                <span>Send via Email Client</span>
              </button>
            </form>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
