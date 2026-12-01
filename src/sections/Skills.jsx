import { useState } from "react";
import Row from "../components/Row";
import Card from "../components/Card";
import Modal from "../components/Modal";
import { gradients } from "../components/gradients";

const skills = [
  { category: "Full-Stack Development", items: ["React", "FastAPI", "REST APIs", "Python"] },
  { category: "Programming Languages", items: ["Python", "Java", "SQL", "C"] },
  { category: "Data Engineering", items: ["BigQuery", "ETL", "Data Warehousing", "GitHub Actions"] },
  { category: "Data Analysis", items: ["Pandas", "NumPy", "Excel", "Google Sheets"] },
  { category: "Business Intelligence", items: ["Tableau", "Looker Studio", "Streamlit"] },
  { category: "Core Concepts", items: ["OOP", "DBMS", "Operating Systems"] },
];

function Skills() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <Row id="skills" title="Skills">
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
      </Row>
      <Modal item={open} onClose={() => setOpen(null)} />
    </>
  );
}

export default Skills;
