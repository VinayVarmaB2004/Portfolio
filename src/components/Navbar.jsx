import { useEffect, useRef, useState } from "react";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const EMAIL = "vinaybodakonda@gmail.com";
const PHONE = "9390424850";

const links = [
  ["Home", "home"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

function Navbar() {
  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);

  // underline the link of the section currently on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // close the V menu on outside click or Escape
  useEffect(() => {
    const onDown = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenu(false);
    const onKey = (e) => e.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 bg-[#141414] px-4 py-3 shadow-lg shadow-black/50 md:min-h-[84px] md:flex-nowrap md:px-12 md:py-0">
      {/* Left: name */}
      <button
        onClick={() => go("home")}
        className="order-1 text-2xl font-black tracking-tight text-red-600 md:text-3xl"
        aria-label="Home"
      >
        Vinay Bodakonda
      </button>

      {/* Right: sections */}
      <div className="no-scrollbar order-3 flex w-full gap-7 overflow-x-auto md:order-2 md:ml-auto md:mr-8 md:w-auto md:gap-9">
        {links.map(([label, id]) => (
          <button
            key={id}
            onClick={() => go(id)}
            className={`whitespace-nowrap border-b-2 py-2 text-[15px] tracking-wide transition md:text-base ${
              active === id
                ? "border-red-600 font-semibold text-white"
                : "border-transparent font-medium text-neutral-400 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Far right: V profile with contact details */}
      <div ref={menuRef} className="relative order-2 md:order-3">
        <button
          onClick={() => setMenu((m) => !m)}
          aria-label="Contact details"
          aria-expanded={menu}
          className="flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br from-red-600 to-red-900 text-lg font-bold text-white ring-2 ring-transparent transition hover:ring-white/70"
        >
          V
        </button>

        {menu && (
          <div className="absolute right-0 top-full mt-3 w-72 rounded-md border border-white/10 bg-[#181818] p-2 shadow-2xl shadow-black">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 rounded p-3 transition hover:bg-neutral-800"
            >
              <FaEnvelope className="shrink-0 text-red-500" size={18} />
              <span className="min-w-0">
                <span className="block text-xs text-neutral-400">Email</span>
                <span className="block truncate text-sm font-semibold text-white">{EMAIL}</span>
              </span>
            </a>
            <a
              href={`tel:+91${PHONE}`}
              className="flex items-center gap-3 rounded p-3 transition hover:bg-neutral-800"
            >
              <FaPhoneAlt className="shrink-0 text-red-500" size={17} />
              <span className="min-w-0">
                <span className="block text-xs text-neutral-400">Phone</span>
                <span className="block text-sm font-semibold text-white">{PHONE}</span>
              </span>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;