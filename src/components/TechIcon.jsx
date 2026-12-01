import {
  SiPython, SiReact, SiFastapi, SiGooglebigquery, SiGithubactions, SiPandas,
  SiNumpy, SiStreamlit, SiGooglesheets, SiLooker, SiC, SiGooglegemini, SiRedash,
} from "react-icons/si";
import {
  FaJava, FaDatabase, FaFileExcel, FaCode, FaProjectDiagram, FaChartBar, FaChartLine,
  FaLanguage, FaCubes, FaDesktop, FaExchangeAlt, FaWarehouse, FaPlug,
} from "react-icons/fa";

// name -> [icon, brand colour]. Add new skills here and the logo shows up everywhere.
const MAP = {
  Python: [SiPython, "#4B8BBE"],
  Java: [FaJava, "#ED8B00"],
  C: [SiC, "#A8B9CC"],
  SQL: [FaDatabase, "#7FB3E8"],
  React: [SiReact, "#61DAFB"],
  FastAPI: [SiFastapi, "#009688"],
  "REST APIs": [FaPlug, "#9CA3AF"],
  BigQuery: [SiGooglebigquery, "#669DF6"],
  ETL: [FaExchangeAlt, "#F59E0B"],
  "Data Warehousing": [FaWarehouse, "#A78BFA"],
  "GitHub Actions": [SiGithubactions, "#2088FF"],
  Pandas: [SiPandas, "#E70488"],
  NumPy: [SiNumpy, "#4DABCF"],
  Excel: [FaFileExcel, "#21A366"],
  "Google Sheets": [SiGooglesheets, "#34A853"],
  Tableau: [FaChartLine, "#E97627"],
  "Looker Studio": [SiLooker, "#4285F4"],
  Streamlit: [SiStreamlit, "#FF4B4B"],
  Redash: [SiRedash, "#FF7964"],
  "Gemini AI": [SiGooglegemini, "#8E75B2"],
  NLP: [FaLanguage, "#F472B6"],
  Heaps: [FaProjectDiagram, "#34D399"],
  DSA: [FaProjectDiagram, "#34D399"],
  OOP: [FaCubes, "#FBBF24"],
  DBMS: [FaDatabase, "#7FB3E8"],
  "Operating Systems": [FaDesktop, "#9CA3AF"],
};

function TechIcon({ name, size = 20, mono = false }) {
  const [Icon, color] = MAP[name] || [FaCode, "#ffffff"];
  return <Icon size={size} color={mono ? "#ffffff" : color} aria-hidden="true" />;
}

export default TechIcon;
