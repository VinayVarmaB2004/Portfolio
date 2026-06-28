import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto px-8 py-20"
    >

      {/* Left Side */}
      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-blue-400 text-lg mb-3">
          👋 Hello, I'm
        </p>

        <h1 className="text-6xl font-bold leading-tight">
          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Vinay
          </span>
          <br />
          <span className="text-white">Bodakonda</span>
        </h1>

        <h2 className="text-2xl text-slate-300 mt-5">
          Data Analyst | AI & ML Engineer
        </h2>

        <p className="text-slate-400 mt-6 text-lg leading-8 max-w-xl">
          Transforming data into actionable insights through analytics,
          visualization, and machine learning.
        </p>

        {/* Buttons */}
        <div className="flex gap-5 mt-10">

  {/* View Resume */}
  <a
    href="/resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-xl text-white font-semibold shadow-lg hover:shadow-blue-500/30"
  >
    View Resume
  </a>

  {/* Download Resume */}
  <a
    href="/resume.pdf"
    download
    className="border border-slate-700 hover:border-slate-400 transition-all px-6 py-3 rounded-xl text-white"
  >
    Download
  </a>

</div>

        {/* Social */}
        <div className="flex items-center gap-6 mt-10 text-slate-300">

          <a href="https://github.com/VinayVarmaB2004" target="_blank" rel="noreferrer">
            <FaGithub size={22} />
          </a>

          <a href="https://linkedin.com/in/vinayvarmab04" target="_blank" rel="noreferrer">
            <FaLinkedin size={22} />
          </a>

          <a href="mailto:vinaybodakonda@gmail.com">
            <FaEnvelope size={22} />
          </a>

        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        className="lg:w-1/2 flex justify-center mt-16 lg:mt-0"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative w-80 h-80 flex items-center justify-center">

          <div className="absolute w-80 h-80 rounded-full bg-blue-500 blur-3xl opacity-30"></div>

          <img
            src="/ecavp.jpg"
            alt="Vinay Bodakonda"
            className="w-72 h-72 rounded-full object-cover border-4 border-blue-500 z-10"
          />

        </div>
      </motion.div>

    </section>
  );
}

export default Hero;