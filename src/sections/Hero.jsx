
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[90vh] items-center bg-[#141414] px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">

        {/* Left Column - Profile Image */}
        <motion.div
          className="flex justify-center md:justify-start"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/ecavp.jpg"
            alt="Bodakonda Vinay"
            className="h-[380px] w-full max-w-md rounded-2xl object-cover object-top shadow-2xl shadow-black/50 md:h-[480px] lg:h-[540px]"
          />
        </motion.div>

        {/* Right Column - Introduction */}
        <motion.div
          className="flex flex-col items-start text-left"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Name */}
          <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl">
            Bodakonda Vinay
          </h1>

          {/* Professional Roles */}
          <p className="mb-4 text-lg font-semibold text-neutral-300">
            Open to roles in
          </p>

          <ul className="space-y-3 text-lg font-medium text-neutral-200 md:text-xl">
            <li className="flex items-center gap-3">
              <span className="text-red-500">•</span>
              AI & ML Engineer
            </li>
            <li className="flex items-center gap-3">
              <span className="text-red-500">•</span>
              Data Analyst
            </li>
            <li className="flex items-center gap-3">
              <span className="text-red-500">•</span>
              Full-Stack Developer
            </li>
          </ul>

          {/* Find My Tutor */}
          <a
            href="https://www.findmytutorapp.info"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-red-600 px-7 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-red-500"
          >
            Visit Find My Tutor
          </a>

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-7 text-base font-semibold text-neutral-300">
            <a
              href="https://github.com/VinayVarmaB2004"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-red-500"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/vinayvarmab04"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-red-500"
            >
              LinkedIn
            </a>
          </div>

          {/* Resume Links - Separate Vertical Arrangement */}
          <div className="mt-7 flex w-full max-w-xs flex-col gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center rounded-md bg-white px-6 py-3 font-bold text-black transition hover:-translate-y-1 hover:bg-neutral-200"
            >
              View Resume
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex w-full items-center justify-center rounded-md bg-neutral-700 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-neutral-600"
            >
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
