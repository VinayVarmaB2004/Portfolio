
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaFileAlt,
  FaGlobe,
} from "react-icons/fa";

const email = "vinaybodakonda@gmail.com";

const cards = [
  {
    Icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/VinayVarmaB2004",
    color: "text-neutral-200",
    border: "hover:border-neutral-300/70",
    glow: "hover:shadow-[0_0_22px_rgba(255,255,255,0.10)]",
  },
  {
    Icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/vinayvarmab04",
    color: "text-sky-400",
    border: "hover:border-sky-400/70",
    glow: "hover:shadow-[0_0_22px_rgba(56,189,248,0.18)]",
  },
  {
    Icon: FaFileAlt,
    label: "Resume",
    href: "/resume.pdf",
    color: "text-emerald-400",
    border: "hover:border-emerald-400/70",
    glow: "hover:shadow-[0_0_22px_rgba(52,211,153,0.18)]",
  },
  {
    Icon: FaGlobe,
    label: "Find My Tutor",
    href: "https://www.findmytutorapp.info",
    color: "text-violet-400",
    border: "hover:border-violet-400/70",
    glow: "hover:shadow-[0_0_22px_rgba(167,139,250,0.18)]",
  },
];

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.log("Copy failed", err);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-white/10 px-6 py-16 md:px-12 lg:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-7xl text-center"
      >
        {/* Section Heading */}
        <div className="mb-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Let's Connect
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Get in Touch
          </h2>
        </div>

        <p className="mx-auto max-w-xl text-base leading-7 text-neutral-300 md:text-lg">
          Open to Full-Stack, Data Analyst, AI/ML, and Business Analyst roles.
        </p>

        {/* Email */}
        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <div className="flex min-w-0 flex-1 items-center justify-between rounded-lg border border-white/15 bg-[#181818] px-4 py-4 text-left transition hover:border-red-500/50">
            <span className="truncate text-white">{email}</span>

            <button
              onClick={copyEmail}
              className="ml-3 shrink-0 text-sm font-semibold text-red-400 transition hover:text-red-300"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <a
            href={`mailto:${email}`}
            className="rounded-lg bg-red-600 px-8 py-4 text-base font-bold text-white transition duration-300 hover:bg-red-500 hover:shadow-lg hover:shadow-red-600/20"
          >
            Send Email
          </a>
        </div>

        {/* External Profiles */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4">
          {cards.map(({ Icon, label, href, color, border, glow }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`
                group flex flex-col items-center gap-4
                rounded-xl border border-white/10
                bg-gradient-to-br from-[#202020] to-[#171717]
                p-7 text-white
                transition-all duration-300 ease-out
                hover:-translate-y-1.5
                ${border} ${glow}
              `}
            >
              <Icon
                size={30}
                className={`${color} transition-transform duration-300 group-hover:scale-110`}
              />

              <span className="text-sm font-semibold transition-colors duration-300 group-hover:text-white">
                {label}
              </span>
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="mt-16 border-t border-white/10 pt-6 text-sm text-neutral-500">
          © 2026 Vinay Bodakonda. All rights reserved.
        </p>
      </motion.div>
    </section>
  );
}

export default Contact;
