import { useState } from "react";
import {
  FaUserEdit, FaUserCheck, FaSearch,
  FaChartPie, FaRobot, FaEnvelopeOpenText, FaSortNumericDown,
} from "react-icons/fa";
import Row from "../components/Row";
import Card from "../components/Card";
import Modal from "../components/Modal";
import TechIcon from "../components/TechIcon";
import { gradients } from "../components/gradients";

const projects = [
  {
    title: "Business Performance Analytics Dashboard",
    icon: FaChartPie,
    type: "Professional",
    tech: "Tableau | Excel | Redash",
    description:
      "Designed a 6-tab Tableau dashboard for KPI tracking and executive reporting with accurate data validation.",
  },
  {
    title: "DataTalk AI – AI Powered Analytics Platform",
    icon: FaRobot,
    type: "Ongoing",
    tech: "Pandas | Streamlit | Gemini AI",
    description:
      "AI system converting natural language into automated business analytics workflows using multi-table datasets.",
  },
  {
    title: "Spam Email Classification Web App",
    icon: FaEnvelopeOpenText,
    type: "Academic",
    tech: "Python | NLP | Streamlit",
    github: "https://github.com/VinayVarmaB2004/Spam-mail-Detector",
    live: "https://spam-mail-detector-cwnlynh5knfvuuar7fuswv.streamlit.app/",
    description: "NLP-based spam classifier using TF-IDF and Naïve Bayes achieving 98% accuracy.",
  },
  {
    title: "Real-Time Median Tracking System",
    icon: FaSortNumericDown,
    type: "Academic",
    tech: "Python | Heaps | DSA",
    github: "https://github.com/VinayVarmaB2004/MedianVisualiser",
    live: "https://medianvisualiser-ypdii9c6pfntwcb6l8ntpf.streamlit.app/",
    description: "Efficient streaming system using heap structures for real-time median computation.",
  },
];

const steps = [
  [FaUserEdit, "Parents post their tuition requirement directly on the platform."],
  [FaUserCheck, "Tutors apply directly to the requirement, with no consultant in between."],
  [FaSearch, "Parents can also browse tutors on their own and pick the one they like."],
];

function Projects() {
  const [open, setOpen] = useState(null);

  const select = (p, i) => {
    const tags = p.tech.split("|").map((t) => t.trim());
    setOpen({
      title: p.title,
      gradient: gradients[i % gradients.length],
      meta: p.type,
      description: p.description,
      icon: p.icon,
      tags,
      links: [p.live && ["Live demo", p.live], p.github && ["GitHub", p.github]].filter(Boolean),
    });
  };

  return (
    <>
      {/* Featured: Find My Tutor */}
      <section id="projects" className="mb-10 px-4 md:mb-12 md:px-12">
        <h2 className="mb-6 text-xl font-semibold text-white md:text-2xl">Featured project</h2>
        <div className="rounded-lg bg-gradient-to-br from-red-800 via-neutral-900 to-neutral-900 p-6 ring-1 ring-white/10 md:p-10">
          <span className="rounded bg-red-600 px-2 py-0.5 text-xs font-bold text-white">Live in production</span>
          <h3 className="mt-4 text-3xl font-black text-white md:text-5xl">Find My Tutor</h3>
          <p className="mt-2 text-lg text-neutral-300">
            A tutor marketplace with no consultant in the middle.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["React", "FastAPI"].map((t) => (
              <span key={t} className="flex items-center gap-2 rounded bg-black/50 px-3 py-1.5 text-sm text-white">
                <TechIcon name={t} size={16} />
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="text-lg font-bold text-white">The problem</h4>
              <p className="mt-2 leading-7 text-neutral-300">
                In the real world, tuition consultancies sit between parents and tutors and take a 50% cut.
                Tutors often cheat the consultancies by bypassing them, so the arrangement doesn’t work
                well for anyone.
              </p>
              <h4 className="mt-6 text-lg font-bold text-white">The result</h4>
              <p className="mt-2 leading-7 text-neutral-300">
                No middleman and no commission. A small demo request fee keeps the platform running.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white">How it works</h4>
              <ul className="mt-3 space-y-3">
                {steps.map(([Icon, text]) => (
                  <li key={text} className="flex items-start gap-3 text-neutral-300">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/50 text-red-500">
                      <Icon size={16} />
                    </span>
                    <span className="leading-6">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href="https://www.findmytutorapp.info"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded bg-white px-7 py-3 font-bold text-black transition hover:bg-white/80"
          >
            ▶ Visit live site
          </a>
        </div>
      </section>

      <Row id="more-projects" title="More projects">
        {projects.map((p, i) => (
          <Card
            key={p.title}
            title={p.title}
            subtitle={p.tech}
            badge={p.type}
            icon={p.icon}
            icons={p.tech.split("|").map((t) => t.trim())}
            gradient={gradients[(i + 1) % gradients.length]}
            onClick={() => select(p, i + 1)}
          />
        ))}
      </Row>
      <Modal item={open} onClose={() => setOpen(null)} />
    </>
  );
}

export default Projects;
