
import { useState } from "react";
import {
  FaCheckCircle,
  FaExternalLinkAlt,
  FaChevronDown,
} from "react-icons/fa";
import TechIcon from "../components/TechIcon";


const features = [
  "Three Dedicated Portals – Separate Parent, Tutor, and Admin portals",
  "Registration & Verification – Parent and tutor registration with admin approval",
  "Tuition Request Management – Submission and management of tuition requirements",
  "Tutor Discovery & Matching – Opportunities matched with teaching preferences and requirements",
  "One-Time Demo Request Fee – Fee based on tuition fee slabs, with no monthly commission",
  "Demo & Assignment Management – Demo scheduling, tutor assignment, and centralized admin management",
];


const stack = [
  ["Frontend", ["React", "JavaScript", "HTML", "CSS"]],
  ["Backend", ["Python", "FastAPI"]],
  ["Database", ["MongoDB Atlas"]],
  ["Auth", ["JWT", "OTP"]],
  ["Deployment", ["Vercel", "Render"]],
];

const sections = [
  { id: "problem", label: "What's the Problem?" },
  { id: "solution", label: "What's the Solution?" },
  { id: "features", label: "Key Features" },
  { id: "stack", label: "Technology Stack" },
];

const SITE = "https://www.findmytutorapp.info/";
const GITHUB = "";

function FindMyTutor() {
  const [activeSection, setActiveSection] = useState(null);

  const toggleSection = (id) => {
    setActiveSection((current) => (current === id ? null : id));
  };

  return (
    <section
      id="find-my-tutor"
      className="px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Real-World Applications
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Find My Tutor
          </h2>

          <p className="mt-3 max-w-3xl text-base leading-7 text-neutral-400">
            A full-stack home tuition management platform that connects
            parents and tutors directly while simplifying registration,
            tutor matching, demo scheduling, and assignment management.
          </p>
        </div>

        {/* Main Project Container */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-red-950/40 via-neutral-900 to-neutral-900 p-5 shadow-xl shadow-black/20 md:p-8">

          {/* Project Header */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Live in Production
              </span>

              <p className="mt-3 text-sm text-neutral-400">
                Full-stack web application
              </p>
            </div>

            <a
              href={SITE}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-red-500"
            >
              Visit Live Website
              <FaExternalLinkAlt size={12} />
            </a>
          </div>

          {/* Website Image */}
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30 shadow-lg">
            <div className="flex items-center gap-2 border-b border-white/10 bg-neutral-950 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

              <span className="ml-3 truncate text-xs text-neutral-500">
                findmytutorapp.info
              </span>
            </div>

            <img
              src="/findmytutor.png"
              alt="Find My Tutor website screenshot"
              loading="lazy"
              className="max-h-[480px] w-full object-cover object-top"
            />
          </div>

          {/* Expandable Sections */}
          <div className="mt-7 space-y-3">
            {sections.map(({ id, label }) => {
              const isOpen = activeSection === id;

              return (
                <div
                  key={id}
                  className={`overflow-hidden rounded-xl border transition duration-300 ${
                    isOpen
                      ? "border-red-500/40 bg-black/30"
                      : "border-white/10 bg-black/20 hover:border-white/25"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(id)}
                    aria-expanded={isOpen}
                    aria-controls={`content-${id}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className={`text-base font-semibold transition ${
                      isOpen ? "text-red-400" : "text-white"
                    }`}>
                      {label}
                    </span>

                    <FaChevronDown
                      className={`shrink-0 text-neutral-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-red-400" : ""
                      }`}
                      size={14}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`content-${id}`}
                      className="border-t border-white/10 px-5 py-6"
                    >

                      {/* Problem */}
                      {id === "problem" && (
                        <div className="max-w-4xl">
                          <p className="leading-8 text-neutral-300">
                            Parents and tutors often depend on tuition
                            consultancies to find and arrange home tuition.
                            These consultancies may charge tutors up to
                            50% of the tuition amount as commission,
                            significantly reducing their earnings.
                          </p>

                          <p className="mt-4 leading-8 text-neutral-300">
                            Such high commissions can also encourage
                            parents and tutors to bypass consultancies
                            and connect directly. Meanwhile, finding
                            tutors, coordinating requirements, arranging
                            demos, and finalizing assignments involve
                            considerable manual effort.
                          </p>
                        </div>
                      )}

                      {/* Solution */}
                      {id === "solution" && (
                        <div className="max-w-4xl">
                          <p className="leading-8 text-neutral-300">
                            Find My Tutor provides a direct platform
                            connecting parents and tutors, eliminating
                            the need for a traditional consultancy
                            middle layer.
                          </p>

                          <ul className="mt-5 space-y-3">
                            {[
                              "No charges for parents.",
                              "A one-time demo fee for tutors based on tuition fee slabs.",
                              "No recurring monthly commission deductions.",
                              "Streamlined registration, tutor matching, demo scheduling, and assignment management.",
                            ].map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 text-neutral-300"
                              >
                                <FaCheckCircle
                                  className="mt-1 shrink-0 text-red-500"
                                  size={15}
                                />
                                <span className="leading-6">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Key Features */}
                      {id === "features" && (
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {features.map((feature) => (
                            <div
                              key={feature}
                              className="flex items-start gap-3 rounded-lg border border-white/10 bg-black/20 p-4 transition duration-300 hover:-translate-y-1 hover:border-red-500/40"
                            >
                              <FaCheckCircle
                                className="mt-1 shrink-0 text-red-500"
                                size={14}
                              />
                              <span className="text-sm leading-6 text-neutral-300">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Technology Stack */}
                      {id === "stack" && (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                          {stack.map(([label, items]) => (
                            <div
                              key={label}
                              className="rounded-xl border border-white/10 bg-black/20 p-4 transition duration-300 hover:-translate-y-1 hover:border-red-500/30"
                            >
                              <p className="mb-4 text-sm font-bold text-red-400">
                                {label}
                              </p>

                              <div className="flex flex-wrap gap-2">
                                {items.map((technology) => (
                                  <span
                                    key={technology}
                                    className="inline-flex items-center gap-2 rounded-md bg-neutral-800 px-3 py-2 text-xs font-medium text-neutral-200"
                                  >
                                    <TechIcon name={technology} size={15} />
                                    {technology}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* GitHub Repository */}
          {GITHUB && (
            <div className="mt-6 border-t border-white/10 pt-6">
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-white/40"
              >
                GitHub Repository
                <FaExternalLinkAlt size={11} />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default FindMyTutor;
