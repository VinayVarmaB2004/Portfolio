import { useState } from "react";
import { motion } from "framer-motion";

function Contact() {
  const email = "vinaybodakonda@gmail.com";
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
      className="max-w-7xl mx-auto px-8 py-20"
    >
      {/* Heading */}
      <motion.h2
        className="text-4xl font-bold text-white mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Contact
      </motion.h2>

      {/* Card */}
      <motion.div
        className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500 transition flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Left: Email Info */}
        <div>
          <p className="text-slate-400 text-sm mb-2">
            Email
          </p>

          <p className="text-white text-lg font-medium">
            {email}
          </p>
        </div>

        {/* Right: Buttons */}
        <div className="flex gap-4">

          {/* Copy Button */}
          <button
            onClick={copyEmail}
            className="px-5 py-2 rounded-lg border border-slate-700 hover:border-blue-500 text-white transition"
          >
            {copied ? "Copied!" : "Copy"}
          </button>

          {/* Mail Button */}
          <a
            href={`mailto:${email}`}
            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition font-medium"
          >
            Send Email
          </a>

        </div>
      </motion.div>

      {/* Footer Note */}
      <p className="text-slate-500 text-sm mt-6 text-center">
        Open to Data Analyst, AI/ML, and Business Analyst roles
      </p>
    </section>
  );
}

export default Contact;