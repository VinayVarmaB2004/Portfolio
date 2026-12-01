import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="home" className="relative flex min-h-[90vh] items-end overflow-hidden bg-[#141414]">
      {/* Billboard image (swap object-top / opacity if the crop needs tuning) */}
      <img
        src="/ecavp.jpg"
        alt="Vinay Bodakonda"
        className="absolute right-0 top-0 h-full w-full object-cover object-top opacity-40 md:w-3/5 md:opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#141414] to-transparent" />

      <motion.div
        className="relative z-10 max-w-xl px-4 pb-32 pt-44 md:px-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-4 text-lg font-semibold text-neutral-300">Open to roles in</p>
        <h1 className="text-3xl font-black leading-tight text-white md:text-5xl">
          Full-Stack Developer
          <br />
          Data Analyst
          <br />
          AI & ML Engineer
        </h1>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://www.findmytutorapp.info"
            target="_blank"
            rel="noreferrer"
            className="rounded bg-red-600 px-7 py-3 font-bold text-white transition hover:bg-red-500"
          >
            ▶ Visit Find My Tutor
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded bg-white px-7 py-3 font-bold text-black transition hover:bg-white/80"
          >
            ▶ View Resume
          </a>
          <a
            href="/resume.pdf"
            download
            className="rounded bg-neutral-500/60 px-7 py-3 font-bold text-white transition hover:bg-neutral-500/40"
          >
            Download Resume
          </a>
        </div>

        <div className="mt-8 flex items-center gap-6 text-neutral-200">
          <a href="https://github.com/VinayVarmaB2004" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub size={22} />
          </a>
          <a href="https://linkedin.com/in/vinayvarmab04" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin size={22} />
          </a>
          <a href="mailto:vinaybodakonda@gmail.com" aria-label="Email">
            <FaEnvelope size={22} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
