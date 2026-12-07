
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import FindMyTutor from "./sections/FindMyTutor";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import DSA from "./sections/DSA";
import Ongoing from "./sections/Ongoing";
import CodingProfiles from "./sections/CodingProfiles.jsx";
import Education from "./sections/Education";
import Contact from "./sections/Contact";

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#141414] text-white">
      <Navbar />

      {/* Independent Hero Section */}
      <Hero />

      {/* Separate Main Content */}
      <main>
        <FindMyTutor />
        <Experience />
        <Skills />
        <Projects />
        <DSA />
        <Ongoing />
        <CodingProfiles />
        <Education />
      </main>

      <Contact />
    </div>
  );
}

export default App;
