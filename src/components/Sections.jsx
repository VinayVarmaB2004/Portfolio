function Section({ id, title, children }) {
  return (
    <section id={id} className="mb-10 px-4 md:mb-12 md:px-12">
      <h2 className="mb-6 text-xl font-semibold text-white md:text-2xl">{title}</h2>
      {children}
    </section>
  );
}

export default Section;