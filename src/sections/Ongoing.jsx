
import { FaRobot, FaQuestionCircle } from "react-icons/fa";
import TechIcon from "../components/TechIcon";

const items = [
  {
    title: "DataTalk AI",
    icon: FaRobot,
    description:
      "An AI-driven data analytics application that enables users to interact with structured datasets using natural language and generate meaningful business insights, reducing the need to write SQL queries manually.",
    tech: ["Pandas", "Streamlit", "Gemini AI"],
    colors: {
      card: "bg-gradient-to-br from-[#593719] to-[#34251D]",
      border: "hover:border-orange-400/60",
      icon: "bg-orange-400/20 text-orange-300",
      tag: "bg-orange-950/50 text-orange-100",
      status: "bg-orange-400/15 text-orange-300",
      dot: "bg-orange-400",
    },
  },
  {
    title: "EAMCET Question Bank & Practice Platform",
    icon: FaQuestionCircle,
    description:
      "A web-based EAMCET preparation platform featuring a structured question bank and practice resources to help students strengthen their subject knowledge and exam readiness.",
    tech: [],
    colors: {
      card: "bg-gradient-to-br from-[#51401F] to-[#332D20]",
      border: "hover:border-amber-400/60",
      icon: "bg-amber-400/20 text-amber-300",
      tag: "bg-amber-950/50 text-amber-100",
      status: "bg-amber-400/15 text-amber-300",
      dot: "bg-amber-400",
    },
  },
];

function Ongoing() {
  return (
    <section
      id="ongoing"
      className="px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Currently in Development
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Ongoing Projects
          </h2>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-8">
          {items.map(({ title, icon: Icon, description, tech, colors }) => (
            <article
              key={title}
              className={`rounded-xl border border-dashed border-white/20 ${colors.card} p-7 transition duration-300 hover:-translate-y-1 ${colors.border} hover:shadow-xl hover:shadow-black/30 md:p-8`}
            >
              {/* Title and Status */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${colors.icon}`}
                  >
                    <Icon size={21} />
                  </span>

                  <h3 className="text-lg font-bold leading-snug text-white">
                    {title}
                  </h3>
                </div>

                <span
                  className={`inline-flex shrink-0 items-center gap-2 rounded-md ${colors.status} px-3 py-1.5 text-xs font-bold`}
                >
                  <span className={`h-2 w-2 animate-pulse rounded-full ${colors.dot}`} />
                  In Progress
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-7 text-neutral-200">
                {description}
              </p>

              {/* Technologies */}
              {tech.length > 0 && (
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
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Ongoing;
