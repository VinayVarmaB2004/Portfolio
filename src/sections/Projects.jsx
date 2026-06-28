import { motion } from "framer-motion";

const projects = [
  {
    title: "Business Performance Analytics Dashboard",
    type: "Professional",
    tech: "Tableau | Excel | Redash",
    description:
      "Designed a 6-tab Tableau dashboard for KPI tracking and executive reporting with accurate data validation.",
  },
  {
    title: "DataTalk AI – AI Powered Analytics Platform",
    type: "Ongoing",
    tech: "Pandas | Streamlit | Gemini AI",
    description:
      "AI system converting natural language into automated business analytics workflows using multi-table datasets.",
  },
  {
    title: "Spam Email Classification Web App",
    type: "Academic",
    tech: "Python | NLP | Streamlit",
    github: "https://github.com/VinayVarmaB2004/Spam-mail-Detector",
    live: "https://spam-mail-detector-cwnlynh5knfvuuar7fuswv.streamlit.app/",
    description:
      "NLP-based spam classifier using TF-IDF and Naïve Bayes achieving 98% accuracy.",
  },
  {
    title: "Real-Time Median Tracking System",
    type: "Academic",
    tech: "Python | Heaps | DSA",
    github: "https://github.com/VinayVarmaB2004/MedianVisualiser",
    live: "https://medianvisualiser-ypdii9c6pfntwcb6l8ntpf.streamlit.app/",
    description:
      "Efficient streaming system using heap structures for real-time median computation.",
  },
];

function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-8 py-20">

      <motion.h2
        className="text-4xl font-bold text-white mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs text-blue-400 mb-2">{project.type}</p>

            <h3 className="text-xl font-semibold text-white mb-3">
              {project.title}
            </h3>

            <p className="text-slate-400 text-sm mb-4">
              {project.description}
            </p>

            <p className="text-slate-500 text-xs mb-6">
              {project.tech}
            </p>

            <div className="flex gap-4">

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  className="text-white border border-slate-700 px-4 py-2 rounded-lg hover:border-blue-500"
                >
                  GitHub
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  className="text-white border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                  Live
                </a>
              )}

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Projects;