
import {
  FaProjectDiagram,
  FaSitemap,
  FaSortNumericDown,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";
import TechIcon from "../components/TechIcon";

const items = [
  {
    title: "Median Tracking System",
    icon: FaSortNumericDown,
    description:
      "An interactive implementation for tracking and visualizing the median of a dynamically changing collection of numbers.",
    tech: ["Python", "Streamlit"],
    github: "https://github.com/VinayVarmaB2004/MedianVisualiser",
    live: "https://medianvisualiser-ypdii9c6pfntwcb6l8ntpf.streamlit.app/",
    colors: {
      card: "bg-gradient-to-br from-[#173B5E] to-[#172B49]",
      border: "hover:border-blue-400/50",
      icon: "bg-blue-400/20 text-blue-300",
      tag: "bg-blue-950/50 text-blue-100",
    },
  },
  {
    title: "Trie Data Structure",
    icon: FaSitemap,
    description:
      "An implementation and interactive visualization of the Trie data structure, demonstrating prefix-based searching and related operations.",
    tech: ["Python", "Streamlit"],
    github: "https://github.com/VinayVarmaB2004/TrieDataStructure",
    live: "https://triedatastructure-4fmk35qju6i2ujnpbnslup.streamlit.app/",
    colors: {
      card: "bg-gradient-to-br from-[#34316A] to-[#242447]",
      border: "hover:border-indigo-400/50",
      icon: "bg-indigo-400/20 text-indigo-300",
      tag: "bg-indigo-950/50 text-indigo-100",
    },
  },
  {
    title: "Segment Tree",
    icon: FaProjectDiagram,
    description:
      "An implementation and interactive visualization of Segment Tree operations for efficient range queries and updates.",
    tech: ["Python", "Streamlit"],
    github: "https://github.com/VinayVarmaB2004/SegmentTree",
    live: "https://segmenttree-bhl3ynmctqwtqxx8obbmqg.streamlit.app/",
    colors: {
      card: "bg-gradient-to-br from-[#194C61] to-[#173444]",
      border: "hover:border-cyan-400/50",
      icon: "bg-cyan-400/20 text-cyan-300",
      tag: "bg-cyan-950/50 text-cyan-100",
    },
  },
];

function DSA() {
  return (
    <section
      id="dsa"
      className="px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Problem Solving
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Data Structures & Algorithms
          </h2>
        </div>

        {/* DSA Project Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-8">
          {items.map(({ title, icon: Icon, description, tech, github, live, colors }) => (
            <div
              key={title}
              className={`flex flex-col rounded-xl border border-white/10 ${colors.card} p-7 transition duration-300 hover:-translate-y-1 ${colors.border} hover:shadow-xl hover:shadow-black/30`}
            >
              {/* Title and Icon */}
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colors.icon}`}
                >
                  <Icon size={21} />
                </span>

                <h3 className="text-lg font-bold text-white">
                  {title}
                </h3>
              </div>

              {/* Description */}
              <p className="mt-5 flex-1 text-sm leading-7 text-neutral-200">
                {description}
              </p>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className={`inline-flex items-center gap-2 rounded-md ${colors.tag} px-3 py-2 text-sm`}
                  >
                    <TechIcon name={t} size={14} />
                    {t}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/15 pt-5">
                <a
                  href={live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-black transition hover:bg-neutral-200"
                >
                  Live Demo
                  <FaExternalLinkAlt size={10} />
                </a>

                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-black/30 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-black/50"
                  >
                    <FaGithub size={14} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DSA;
