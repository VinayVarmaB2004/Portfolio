import { useState } from "react";
import Row from "../components/Row";
import Card from "../components/Card";
import Modal from "../components/Modal";
import { FaChartBar } from "react-icons/fa";

const experience = [
  {
    title: "Data Analyst Intern",
    company: "DATABEAT • On-Site Internship",
    period: "Jan 2026 – June 2026",
    gradient: "from-blue-800 to-neutral-900",
    tech: ["BigQuery", "Tableau", "Looker Studio", "GitHub Actions"],
    points: [
      <>
        Automated SSP and DSP data backfilling using GitHub Actions and BigQuery scripts,
        reducing manual processing time by <b className="text-white">90%</b>.
      </>,
      <>
        Managed <b className="text-white">5+ production dashboards</b> and KPI reporting systems
        using BigQuery, Tableau, and Looker Studio, ensuring data accuracy and business
        performance monitoring.
      </>,
      <>
        Collaborated with clients to gather reporting requirements, resolve data discrepancies,
        and implement dashboard enhancements for improved business insights.
      </>,
    ],
  },
];

function Experience() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <Row id="experience" title="Experience">
        {experience.map((e) => (
          <Card
            key={e.title}
            title={e.title}
            subtitle={e.company}
            badge={e.period}
            icons={e.tech}
            icon={FaChartBar}
            gradient={e.gradient}
            onClick={() =>
              setOpen({
                title: e.title,
                gradient: e.gradient,
                meta: `${e.company} · ${e.period}`,
                bullets: e.points,
                tags: e.tech,
                icon: FaChartBar,
              })
            }
          />
        ))}
      </Row>
      <Modal item={open} onClose={() => setOpen(null)} />
    </>
  );
}

export default Experience;
