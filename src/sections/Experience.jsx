
import { FaMapMarkerAlt } from "react-icons/fa";
import TechIcon from "../components/TechIcon";

const experience = [
  {
    role: "Data Analyst Intern",
    company: "DataBeat",
    website: "https://databeat.io/",
    logo: "/databeat-logo.png",
    period: "January 2026 – June 2026",
    mode: "On-site",
    summary:
      "Worked with ad-tech SSP/DSP data pipelines and client-facing business intelligence dashboards.",
    tech: ["GitHub Actions", "BigQuery", "Python", "SQL", "Tableau"],
    points: [
      <>
        Engineered an automated data backfilling pipeline using GitHub Actions
        and BigQuery, reducing processing turnaround time by{" "}
        <b className="text-white">90%</b>.
      </>,
      <>
        Used Python and SQL to clean, validate, and process ad-tech datasets.
      </>,
      <>
        Designed a <b className="text-white">6-tab Tableau dashboard</b> and
        maintained <b className="text-white">5+ production dashboards</b> for
        daily SSP/DSP data tracking and KPI consistency.
      </>,
    ],
    colors: {
      card: "bg-gradient-to-br from-[#172D48] via-[#172B3D] to-[#14232F]",
      border: "hover:border-cyan-400/80",
      glow: "hover:shadow-[0_0_30px_rgba(34,211,238,0.20)]",
      tag: "bg-cyan-950/60 text-cyan-200 border border-cyan-400/20",
      label: "text-cyan-300",
      link: "hover:text-cyan-300",
    },
  },
  {
    role: "Developer & Tester Intern",
    company: "Microarctech",
    website: "https://microarctech.com/index.html",
    logo: "/microarctech-logo.png",
    period: "May 2024 – July 2024",
    mode: "Remote",
    tech: ["HTML", "CSS"],
    points: [
      <>
        Developed and structured{" "}
        <b className="text-white">30+ district-level web pages</b> using HTML
        and CSS in AIEDUERP.
      </>,
      <>
        Conducted functional testing across{" "}
        <b className="text-white">5 application modules</b>.
      </>,
      <>
        Identified and documented software defects through detailed bug
        reports.
      </>,
    ],
    colors: {
      card: "bg-gradient-to-br from-[#302344] via-[#29213B] to-[#201B32]",
      border: "hover:border-violet-400/80",
      glow: "hover:shadow-[0_0_30px_rgba(167,139,250,0.22)]",
      tag: "bg-violet-950/60 text-violet-200 border border-violet-400/20",
      label: "text-violet-300",
      link: "hover:text-violet-300",
    },
  },
];

function Experience() {
  return (
    <section id="experience" className="px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Career Journey
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Professional Experience
          </h2>
        </div>

        {/* Independent Internship Cards */}
        <div className="space-y-6">
          {experience.map((e) => (
            <article
              key={e.company}
              className={`
                rounded-xl border border-white/10
                ${e.colors.card}
                p-7 md:p-8
                transition-all duration-300 ease-out
                hover:-translate-y-1.5
                ${e.colors.border}
                ${e.colors.glow}
              `}
            >
              {/* Role and Company */}
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-xl font-bold text-white md:text-2xl">
                    {e.role}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <img
                      src={e.logo}
                      alt={`${e.company} logo`}
                      className="h-14 w-auto max-w-[180px] rounded-md bg-white p-1.5 object-contain"
                    />

                    <a
                      href={e.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-lg font-bold text-white underline-offset-4 transition-colors duration-200 hover:underline ${e.colors.link}`}
                    >
                      {e.company}
                    </a>
                  </div>
                </div>

                {/* Duration and Work Mode */}
                <div className="sm:text-right">
                  <p className="text-sm font-medium text-neutral-200">
                    {e.period}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-2 rounded-md bg-black/30 px-3 py-1.5 text-xs font-semibold text-neutral-200">
                    <FaMapMarkerAlt size={11} />
                    {e.mode}
                  </span>
                </div>
              </div>

              {/* Summary */}
              {e.summary && (
                <p className="mt-5 max-w-4xl leading-7 text-neutral-200">
                  {e.summary}
                </p>
              )}

              {/* Responsibilities and Achievements */}
              <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-7 text-neutral-200 md:text-base">
                {e.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="mt-6 border-t border-white/15 pt-5">
                <p
                  className={`mb-3 text-xs font-bold uppercase tracking-wider ${e.colors.label}`}
                >
                  Technologies & Tools
                </p>

                <div className="flex flex-wrap gap-2">
                  {e.tech.map((technology) => (
                    <span
                      key={technology}
                      className={`inline-flex items-center gap-2 rounded-md ${e.colors.tag} px-3 py-2 text-sm transition-all duration-200 hover:brightness-125`}
                    >
                      <TechIcon name={technology} size={15} />
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
