"use client";

import React, { useState } from "react";
import { FiMail, FiPhone, FiCopy, FiCheck } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { MagneticButton } from "@/components/MagneticButton";
import { DynamicSecondaryBlob } from "@/components/three/DynamicBlobs";

export function ContactSection() {
  const { contactSection } = PORTFOLIO_DATA;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );

    window.location.href = `mailto:${contactSection.email}?subject=${subject}&body=${body}`;
    setStatusMessage("Opening your email client with your pre-filled message.");
  };

  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      {/* Secondary 3D Blob behind Contact */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 bottom-8 z-0 h-56 w-56 opacity-75 sm:h-72 sm:w-72"
      >
        <DynamicSecondaryBlob variant="contact" />
      </div>

      <div className="relative z-10">
        <SectionHeader
          number={contactSection.sectionNumber}
          heading="GET IN TOUCH."
          subtitle={contactSection.subheading}
        />

        {/* Huge Statement */}
        <h3
          data-reveal="heading"
          className="mb-12 font-display text-[clamp(2.1rem,6.8vw,5.4rem)] font-extrabold uppercase leading-[0.95] tracking-[0.04em] text-[#F5F5F7]"
        >
          {contactSection.heading}
        </h3>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Glass Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {/* Email Card */}
            <div data-reveal="up" className="glass-panel flex flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-[#FF4D00]/15 text-[#FF9A1F]">
                  <FiMail className="h-5 w-5" aria-hidden="true" />
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("email", contactSection.email)}
                  aria-label="Copy email address"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-[#F5F5F7]"
                >
                  {copiedKey === "email" ? (
                    <FiCheck className="h-4 w-4 text-[#C6F135]" />
                  ) : (
                    <FiCopy className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="mt-6">
                <span className="font-dot text-xs uppercase tracking-widest text-[#C6F135]">
                  Email
                </span>
                <a
                  href={`mailto:${contactSection.email}`}
                  className="mt-1 block break-all text-sm font-medium text-[#F5F5F7] transition-colors hover:text-[#FF9A1F] sm:text-base"
                >
                  {contactSection.email}
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div data-reveal="up" className="glass-panel flex flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-[#5B7CFF]/15 text-[#5B7CFF]">
                  <FiPhone className="h-5 w-5" aria-hidden="true" />
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", contactSection.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-[#F5F5F7]"
                >
                  {copiedKey === "phone" ? (
                    <FiCheck className="h-4 w-4 text-[#C6F135]" />
                  ) : (
                    <FiCopy className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="mt-6">
                <span className="font-dot text-xs uppercase tracking-widest text-[#C6F135]">
                  Phone
                </span>
                <a
                  href={`tel:${contactSection.phone.replace(/\s+/g, "")}`}
                  className="mt-1 block text-sm font-medium text-[#F5F5F7] transition-colors hover:text-[#FF9A1F] sm:text-base"
                >
                  {contactSection.phone}
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              data-reveal="up"
              href={contactSection.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex min-h-[140px] flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[#5B7CFF]/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-[#5B7CFF]/15 text-[#5B7CFF]">
                <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-6">
                <span className="font-dot text-xs uppercase tracking-widest text-[#C6F135]">
                  LinkedIn
                </span>
                <span className="mt-1 block text-sm font-medium text-[#F5F5F7] group-hover:text-[#5B7CFF]">
                  eerla-durga-prasad
                </span>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              data-reveal="up"
              href={contactSection.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex min-h-[140px] flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-[#8B5CF6]/15 text-[#8B5CF6]">
                <SiGithub className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-6">
                <span className="font-dot text-xs uppercase tracking-widest text-[#C6F135]">
                  GitHub
                </span>
                <span className="mt-1 block text-sm font-medium text-[#F5F5F7] group-hover:text-[#8B5CF6]">
                  Eerla-Durga-Prasad
                </span>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div data-reveal="up" className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="glass-panel flex h-full flex-col justify-between space-y-5 p-6 sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#A1A1AA]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="min-h-[48px] w-full rounded-2xl border border-white/14 bg-white/[0.04] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA]/60 transition-colors focus:border-[#FF9A1F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#A1A1AA]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-h-[48px] w-full rounded-2xl border border-white/14 bg-white/[0.04] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA]/60 transition-colors focus:border-[#FF9A1F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#A1A1AA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full resize-none rounded-2xl border border-white/14 bg-white/[0.04] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#A1A1AA]/60 transition-colors focus:border-[#FF9A1F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <MagneticButton type="submit" variant="ember">
                  Send Message
                </MagneticButton>
                {statusMessage && (
                  <p role="status" className="text-xs text-[#C6F135]">
                    {statusMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
