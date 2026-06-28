function Navbar() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="flex justify-between items-center px-8 py-5 bg-slate-950 text-white sticky top-0 z-50 border-b border-slate-800">

      {/* Logo */}
      <h1 className="text-xl font-bold">
        Vinay<span className="text-blue-400"></span>
      </h1>

      {/* Links */}
      <div className="flex gap-8 text-slate-300">

        <button
          onClick={() => scrollToSection("home")}
          className="hover:text-white transition"
        >
          Home
        </button>

        <button
          onClick={() => scrollToSection("projects")}
          className="hover:text-white transition"
        >
          Projects
        </button>

        <button
          onClick={() => scrollToSection("skills")}
          className="hover:text-white transition"
        >
          Skills
        </button>

        

        <button
  onClick={() =>
    document.getElementById("experience")?.scrollIntoView({
      behavior: "smooth",
    })
  }
  className="hover:text-white transition"
>
  Experience
  
</button>

<button
  onClick={() =>
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    })
  }
  className="hover:text-white transition"
>
  Contact
</button>

      </div>
    </nav>
  );
}

export default Navbar;