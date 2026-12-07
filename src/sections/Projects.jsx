
import { useState } from "react";
import {
  FaChartPie,
  FaGraduationCap,
  FaEnvelopeOpenText,
} from "react-icons/fa";
import Card from "../components/Card";
import Modal from "../components/Modal";
import { gradients } from "../components/gradients";

const projects = [
  {
    title: "Six-Tab Tableau Analytics Dashboard",
    type: "Professional",
    tech: ["Tableau", "Data Analytics", "Business Intelligence"],
    icon: FaChartPie,
    description:
      "A business intelligence dashboard designed to monitor SSP/DSP performance, visualize important KPIs, and support data-driven analysis.",
    bullets: [
      "Six-tab Tableau dashboard",
      "Business intelligence visualizations",
      "SSP/DSP performance tracking",
      "KPI monitoring and reporting",
    ],
  },
  {
    title: "Find My Tutor",
    type: "Live",
    tech: ["React", "FastAPI", "MongoDB Atlas"],
    icon: FaGraduationCap,
    scrollTo: "find-my-tutor",
  },
  {
    title: "Spam Email Classification Web App",
    type: "Academic",
    tech: ["Python", "NLP", "TF-IDF", "Naive Bayes", "Streamlit"],
    icon: FaEnvelopeOpenText,
    github: "https://github.com/VinayVarmaB2004/Spam-mail-Detector",
    live: "https://spam-mail-detector-cwnlynh5knfvuuar7fuswv.streamlit.app/",
    description:
      "An NLP-based application that classifies emails as spam or legitimate.",
    bullets: [
      "Developed using Python, NLP, TF-IDF, and Naive Bayes",
      "Trained and evaluated on a dataset of 7,000+ email records",
      "Achieved 98% classification accuracy",
      "Streamlit web application for interactive spam prediction",
    ],
  },
];

function Projects() {
  const [open, setOpen] = useState(null);

  const select = (p, i) => {
    if (p.scrollTo) {
      document
        .getElementById(p.scrollTo)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setOpen({
      title: p.title,
      gradient: gradients[i % gradients.length],
      meta: p.type,
      description: p.description,
      bullets: p.bullets,
      tags: p.tech,
      icon: p.icon,
      links: [
        p.live && ["Live Demo", p.live],
        p.github && ["GitHub", p.github],
      ].filter(Boolean),
    });
  };

  return (
    <section id="projects" className="px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Selected Work
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Professional Projects
          </h2>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Card
              key={p.title}
              title={p.title}
              subtitle={
                p.scrollTo
                  ? "View the featured product above"
                  : p.tech.join(", ")
              }
              badge={p.type}
              icons={p.tech}
              icon={p.icon}
              gradient={gradients[i % gradients.length]}
              onClick={() => select(p, i)}
            />
          ))}
        </div>
      </div>

      <Modal item={open} onClose={() => setOpen(null)} />
    </section>
  );
}

export default Projects;
