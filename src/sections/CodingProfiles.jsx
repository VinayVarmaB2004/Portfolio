
import { SiLeetcode, SiCodechef } from "react-icons/si";
import { FaCode, FaExternalLinkAlt } from "react-icons/fa";

const profiles = [
  {
    name: "LeetCode",
    icon: SiLeetcode,
    color: "#FFA116",
    card: "bg-gradient-to-br from-[#49351F] to-[#30251F]",
    border: "hover:border-orange-400/60",
    iconBg: "bg-orange-400/15",
  },
  {
    name: "CodeChef",
    icon: SiCodechef,
    color: "#E0B98D",
    card: "bg-gradient-to-br from-[#45352D] to-[#2E2825]",
    border: "hover:border-amber-300/60",
    iconBg: "bg-amber-300/15",
  },
  {
    name: "MentorPick",
    icon: FaCode,
    color: "#F87171",
    card: "bg-gradient-to-br from-[#49304D] to-[#30243A]",
    border: "hover:border-purple-400/60",
    iconBg: "bg-purple-400/15",
  },
];

const profileLinks = {
  LeetCode: "https://leetcode.com/u/VinayVarmaB/",
  CodeChef: "https://www.codechef.com/users/codingvinay",
  MentorPick: "https://mentorpick.com/profile/22311a05v1-vinay",
};

function CodingProfiles() {
  return (
    <section
      id="profiles"
      className="px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Competitive Programming
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Coding Profiles
          </h2>
        </div>

        {/* Profile Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {profiles.map(({ name, icon: Icon, color, card, border, iconBg }) => (
            <article
              key={name}
              className={`flex items-center justify-between gap-4 rounded-xl border border-white/10 ${card} p-7 transition duration-300 hover:-translate-y-1 ${border} hover:shadow-xl hover:shadow-black/30 md:p-8`}
            >
              <div className="flex min-w-0 items-center gap-4">
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
                >
                  <Icon
                    size={30}
                    color={color}
                    aria-hidden="true"
                  />
                </span>

                <h3 className="text-lg font-bold text-white md:text-xl">
                  {name}
                </h3>
              </div>

              <a
                href={profileLinks[name]}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-black transition hover:bg-neutral-200"
              >
                View
                <FaExternalLinkAlt size={10} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CodingProfiles;
