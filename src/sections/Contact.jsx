import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFileAlt, FaGlobe } from "react-icons/fa";

const email = "vinaybodakonda@gmail.com";

const cards = [
  [FaGithub, "GitHub", "https://github.com/VinayVarmaB2004"],
  [FaLinkedin, "LinkedIn", "https://linkedin.com/in/vinayvarmab04"],
  [FaFileAlt, "Resume", "/resume.pdf"],
  [FaGlobe, "Find My Tutor", "https://www.findmytutorapp.info"],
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
    <section id="contact" className="border-t-8 border-[#232323] px-4 py-16 text-center md:px-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="mx-auto max-w-3xl text-3xl font-black text-white md:text-5xl">
          Ready to build something together?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-neutral-300">
          Open to Full-Stack, Data Analyst, AI/ML, and Business Analyst roles.
        </p>

        {/* Like Netflix's "Get Started" bar */}
        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <div className="flex flex-1 items-center justify-between rounded border border-neutral-500 bg-black/60 px-4 py-4 text-left">
            <span className="truncate text-white">{email}</span>
            <button
              onClick={copyEmail}
              className="ml-3 shrink-0 text-sm font-semibold text-neutral-300 hover:text-white"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <a
            href={`mailto:${email}`}
            className="rounded bg-red-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-red-500"
          >
            Send Email ›
          </a>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {cards.map(([Icon, label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center gap-3 rounded bg-neutral-900 p-6 text-white transition hover:scale-105 hover:bg-neutral-800"
            >
              <Icon size={28} />
              <span className="text-sm font-semibold">{label}</span>
            </a>
          ))}
        </div>

        <p className="mt-12 text-sm text-neutral-500">© 2026 Vinay Bodakonda</p>
      </motion.div>
    </section>
  );
}

export default Contact;
