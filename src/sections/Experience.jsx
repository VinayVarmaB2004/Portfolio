import { motion } from "framer-motion";

function Experience() {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      {/* Heading */}
      <motion.h2
        className="text-4xl font-bold text-white mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Experience
      </motion.h2>

      {/* Card */}
      <motion.div
        className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500 transition hover:shadow-lg hover:shadow-blue-500/10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="mb-6">
          <h3 className="text-2xl font-semibold text-white">
            Data Analyst Intern
          </h3>

          <p className="text-blue-400 mt-1">
            DATABEAT • On-Site Internship
          </p>

          <p className="text-slate-500 text-sm mt-1">
            Jan 2026 – June 2026
          </p>
        </div>

        {/* Points */}
        <ul className="space-y-4 text-slate-300 text-sm leading-6">

          <li>
            Automated SSP and DSP data backfilling using GitHub Actions and BigQuery scripts,
            reducing manual processing time by <span className="text-white font-semibold">90%</span>.
          </li>

          <li>
            Managed <span className="text-white font-semibold">5+ production dashboards</span> and KPI reporting systems using
            BigQuery, Tableau, and Looker Studio, ensuring data accuracy and business performance monitoring.
          </li>

          <li>
            Collaborated with clients to gather reporting requirements, resolve data discrepancies,
            and implement dashboard enhancements for improved business insights.
          </li>

        </ul>

      </motion.div>
    </section>
  );
}

export default Experience;