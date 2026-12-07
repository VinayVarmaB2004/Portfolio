
import { useState } from "react";
import Card from "../components/Card";
import Modal from "../components/Modal";
import { gradients } from "../components/gradients";

const skills = [
  {
    category: "Programming Languages",
    items: ["Python", "Java", "SQL", "C"],
  },
  {
    category: "Full-Stack Development",
    items: ["React", "FastAPI", "REST APIs", "HTML", "CSS"],
  },
  {
    category: "Data Engineering",
    items: ["BigQuery", "ETL", "Data Warehousing", "GitHub Actions"],
  },
  {
    category: "Data Analysis",
    items: ["Pandas", "NumPy", "Excel", "Google Sheets"],
  },
  {
    category: "Business Intelligence",
    items: ["Tableau", "Looker Studio", "Streamlit"],
  },
  {
    category: "AI & ML",
    items: ["Generative AI", "LLMs", "Natural Language Processing"],
  },
];

function Skills() {
  const [open, setOpen] = useState(null);

  return (
    <section
      id="skills"
      className="px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
            Technical Capabilities
          </p>

          <h2 className="text-3xl font-black text-white md:text-4xl">
            Technical Expertise
          </h2>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-8">
          {skills.map((g, i) => {
            const gradient = gradients[(i + 1) % gradients.length];

            return (
              <Card
                key={g.category}
                title={g.category}
                subtitle={`${g.items.length} skills`}
                icons={g.items}
                gradient={gradient}
                onClick={() =>
                  setOpen({
                    title: g.category,
                    gradient,
                    meta: `${g.items.length} skills`,
                    skills: g.items,
                  })
                }
              />
            );
          })}
        </div>
      </div>

      <Modal
        item={open}
        onClose={() => setOpen(null)}
      />
    </section>
  );
}

export default Skills;
