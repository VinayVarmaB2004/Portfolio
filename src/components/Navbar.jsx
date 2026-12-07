
import { useEffect, useRef, useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const EMAIL = "vinaybodakonda@gmail.com";
const PHONE = "9390424850";

const links = [
  ["Home", "home", "home"],
  ["FMT", "fmt", "find-my-tutor"],
  ["Experience", "experience", "experience"],
  ["Skills", "skills", "skills"],
  ["Projects", "projects", "projects"],
  ["Education", "education", "education"],
  ["Contact", "contact", "contact"],
];

const watch = {
  home: "home",
  "find-my-tutor": "fmt",
  experience: "experience",
  skills: "skills",
  projects: "projects",
  dsa: "projects",
  ongoing: "projects",
  education: "education",
  contact: "contact",
};

function Navbar() {
  const [active, setActive] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length) {
          setActive(watch[visibleEntries[0].target.id] || "home");
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    Object.keys(watch).forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setMobileMenu(false);
      }

      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setProfileMenu(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
        setProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const go = (id) => {
    setMobileMenu(false);
    setProfileMenu(false);

    const section = document.getElementById(id);

    if (section) {
      const navHeight = navRef.current?.offsetHeight || 0;
      const top =
        section.getBoundingClientRect().top +
        window.scrollY -
        navHeight;

      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const linkClass = (key) =>
    `whitespace-nowrap border-b-2 py-2 text-sm font-medium tracking-wide text-white transition-all duration-200 xl:text-[15px] ${
      active === key
        ? "border-red-600"
        : "border-transparent hover:border-red-500"
    }`;

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#141414] shadow-lg shadow-black/40"
    >
      {/* Mobile / Tablet Layout */}
      <div className="grid min-h-[68px] grid-cols-[40px_1fr_40px] items-center px-5 lg:hidden">

        {/* Hamburger - Left */}
        <div ref={mobileMenuRef} className="relative justify-self-start">
          <button
            onClick={() => setMobileMenu((open) => !open)}
            aria-label={mobileMenu ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenu}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#202020] text-white transition hover:border-red-500/60 hover:text-red-400"
          >
            {mobileMenu ? <FaTimes size={19} /> : <FaBars size={19} />}
          </button>

          {mobileMenu && (
            <div className="absolute left-0 top-full mt-3 w-64 overflow-hidden rounded-xl border border-white/10 bg-[#181818] p-3 shadow-2xl shadow-black/60">
              <div className="mb-2 border-b border-white/10 px-3 pb-3">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                  Navigation
                </p>
              </div>

              <div className="flex flex-col">
                {links.map(([label, key, to]) => (
                  <button
                    key={key}
                    onClick={() => go(to)}
                    className={`w-full border-b-2 px-3 py-3 text-left text-sm text-white transition last:border-b-0 ${
                      active === key
                        ? "border-red-600 bg-red-600/10 font-semibold"
                        : "border-transparent hover:border-red-500 hover:bg-white/5"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Name - Center */}
        <button
          onClick={() => go("home")}
          aria-label="Go to Home"
          className="justify-self-center whitespace-nowrap text-lg font-black tracking-tight text-red-600 transition hover:text-red-500 sm:text-xl"
        >
          Bodakonda Vinay
        </button>

        {/* Profile - Right */}
        <div className="relative justify-self-end" ref={profileMenuRef}>
          <ProfileButton
            profileMenu={profileMenu}
            setProfileMenu={setProfileMenu}
          />
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden min-h-[84px] items-center justify-between px-10 lg:flex xl:px-12">

        {/* Name - Left */}
        <button
          onClick={() => go("home")}
          aria-label="Go to Home"
          className="shrink-0 text-3xl font-black tracking-tight text-red-600 transition hover:text-red-500"
        >
          Bodakonda Vinay
        </button>

        {/* Navigation + Profile - Right, shifted towards name */}
        <div className="mr-4 flex items-center gap-5 xl:mr-6 xl:gap-6 2xl:gap-7">
          <div className="flex items-center gap-5 xl:gap-7 2xl:gap-8">
            {links.map(([label, key, to]) => (
              <button
                key={key}
                onClick={() => go(to)}
                className={linkClass(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div ref={profileMenuRef} className="relative shrink-0">
            <ProfileButton
              profileMenu={profileMenu}
              setProfileMenu={setProfileMenu}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

function ProfileButton({ profileMenu, setProfileMenu }) {
  return (
    <>
      <button
        onClick={() => setProfileMenu((open) => !open)}
        aria-label="Contact details"
        aria-expanded={profileMenu}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-900 text-lg font-bold text-white ring-2 ring-transparent transition hover:ring-white/70"
      >
        V
      </button>

      {profileMenu && (
        <div className="absolute right-0 top-full z-50 mt-3 w-72 rounded-xl border border-white/10 bg-[#181818] p-2 shadow-2xl shadow-black/60">
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-3 rounded-lg p-3 transition hover:bg-neutral-800"
          >
            <FaEnvelope className="shrink-0 text-red-500" size={18} />
            <span className="min-w-0">
              <span className="block text-xs text-neutral-400">Email</span>
              <span className="block truncate text-sm font-semibold text-white">
                {EMAIL}
              </span>
            </span>
          </a>

          <a
            href={`tel:+91${PHONE}`}
            className="flex items-center gap-3 rounded-lg p-3 transition hover:bg-neutral-800"
          >
            <FaPhoneAlt className="shrink-0 text-red-500" size={17} />
            <span className="min-w-0">
              <span className="block text-xs text-neutral-400">Phone</span>
              <span className="block text-sm font-semibold text-white">
                {PHONE}
              </span>
            </span>
          </a>
        </div>
      )}
    </>
  );
}

export default Navbar;
