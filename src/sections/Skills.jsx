import { motion } from "framer-motion";

const skills = [
  {
    category: "Programming Languages",
    items: ["Python", "Java", "SQL", "C"],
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
    category: "Core Concepts",
    items: ["OOP", "DBMS", "Operating Systems"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      {/* Heading */}
      <motion.h2
        className="text-4xl font-bold text-white mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {skills.map((group, index) => (
          <motion.div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition hover:shadow-lg hover:shadow-blue-500/10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Category */}
            <h3 className="text-lg font-semibold text-white mb-4">
              {group.category}
            </h3>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">

              {group.items.map((skill, i) => (
                <span
                  key={i}
                  className="text-sm text-slate-300 border border-slate-700 px-3 py-1 rounded-full hover:border-blue-500 transition"
                >
                  {skill}
                </span>
              ))}

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Skills;