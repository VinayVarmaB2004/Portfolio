import { useRef } from "react";

function Row({ id, title, children }) {
  const ref = useRef(null);
  const scroll = (dir) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <section id={id} className="mb-10 px-4 md:mb-12 md:px-12">
      <h2 className="text-xl font-semibold text-white md:text-2xl">{title}</h2>
      <div className="group relative">
        <button
          aria-label="Scroll left"
          onClick={() => scroll(-1)}
          className="absolute -left-4 bottom-0 top-0 z-20 hidden w-12 bg-black/50 text-3xl text-white opacity-0 transition group-hover:opacity-100 md:block md:-left-12"
        >
          ‹
        </button>
        <div ref={ref} className="no-scrollbar flex snap-x gap-2 overflow-x-auto py-6">
          {children}
        </div>
        <button
          aria-label="Scroll right"
          onClick={() => scroll(1)}
          className="absolute -right-4 bottom-0 top-0 z-20 hidden w-12 bg-black/50 text-3xl text-white opacity-0 transition group-hover:opacity-100 md:block md:-right-12"
        >
          ›
        </button>
      </div>
    </section>
  );
}

export default Row;