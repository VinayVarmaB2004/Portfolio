import { createElement, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TechIcon from "./TechIcon";

function Modal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-[#181818]"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full bg-[#181818] text-white"
            >
              ✕
            </button>

            <div className={`relative flex aspect-[16/7] items-end bg-gradient-to-br ${item.gradient} p-6`}>
              {item.icon && (
                <span className="absolute right-6 top-1/2 flex h-24 w-24 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white md:right-10 md:h-32 md:w-32">
                  {createElement(item.icon, { size: 56 })}
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] to-transparent" />
              <h3 className="relative text-2xl font-bold text-white md:text-3xl">{item.title}</h3>
            </div>

            <div className="p-6 pt-2">
              {item.meta && <p className="mb-3 font-bold text-green-400">{item.meta}</p>}
              {item.description && <p className="leading-7 text-neutral-300">{item.description}</p>}

              {item.bullets && (
                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-neutral-300">
                  {item.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {/* Skill grid with logos */}
              {item.skills && (
                <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {item.skills.map((s) => (
                    <div key={s} className="flex items-center gap-3 rounded bg-neutral-800 p-3">
                      <TechIcon name={s} size={26} />
                      <span className="text-sm font-semibold text-white">{s}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech chips with logos */}
              {item.tags && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span key={t} className="flex items-center gap-2 rounded bg-neutral-700 px-3 py-1.5 text-sm text-white">
                      <TechIcon name={t} size={15} />
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {item.links?.length > 0 && (
                <div className="mt-6 flex gap-3">
                  {item.links.map(([label, href], i) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className={`rounded px-5 py-2 font-semibold ${
                        i === 0 ? "bg-white text-black hover:bg-neutral-300" : "bg-neutral-600/70 text-white hover:bg-neutral-600"
                      }`}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Modal;
