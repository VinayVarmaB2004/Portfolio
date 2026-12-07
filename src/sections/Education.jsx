
import { FaUniversity, FaSchool } from "react-icons/fa";

const education = [
  {
    icon: FaUniversity,
    school: "Sreenidhi Institute of Science and Technology",
    degree: "B.Tech – Computer Science and Engineering",
    period: "November 2022 – June 2026",
    scoreLabel: "CGPA",
    score: "9.02",
  },
  {
    icon: FaSchool,
    school: "Gouthami Junior College",
    degree: "Intermediate – MPC",
    period: "June 2020 – April 2022",
    scoreLabel: "Percentage",
    score: "98%",
  },
];

function Education() {
  return (
    <section id="education" className="px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Academic Background
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Education
          </h2>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {education.map(
            ({ icon: Icon, school, degree, period, scoreLabel, score }) => (
              <article
                key={school}
                className="
                  group flex gap-5 rounded-xl
                  border border-emerald-400/15
                  bg-gradient-to-br from-[#183B36] via-[#192F30] to-[#172729]
                  p-6 md:p-8
                  transition-all duration-300 ease-out
                  hover:-translate-y-1.5
                  hover:border-emerald-300/80
                  hover:shadow-[0_0_30px_rgba(52,211,153,0.18)]
                "
              >
                {/* Institution Icon */}
                <span
                  className="
                    flex h-12 w-12 shrink-0 items-center justify-center
                    rounded-lg border border-emerald-300/20
                    bg-emerald-400/15 text-emerald-300
                    transition-all duration-300
                    group-hover:border-emerald-300/50
                    group-hover:bg-emerald-400/25
                    group-hover:text-emerald-200
                  "
                >
                  <Icon size={22} />
                </span>

                {/* Education Details */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-emerald-100">
                    {school}
                  </h3>

                  <p className="mt-2 leading-6 text-neutral-200">
                    {degree}
                  </p>

                  <p className="mt-2 text-sm text-neutral-400">
                    {period}
                  </p>

                  {/* Academic Score */}
                  <p className="mt-5 inline-flex items-center gap-2 rounded-md border border-emerald-400/20 bg-emerald-950/50 px-3 py-2 text-sm">
                    <span className="text-emerald-200/70">
                      {scoreLabel}
                    </span>

                    <span className="font-bold text-emerald-300">
                      {score}
                    </span>
                  </p>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default Education;
