import TechIcon from "./TechIcon";

function Card({ title, subtitle, badge, gradient, icons = [], icon: Icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative flex aspect-video w-64 shrink-0 snap-start flex-col justify-end overflow-hidden rounded-md bg-gradient-to-br ${gradient} p-4 text-left text-white transition duration-300 hover:z-10 hover:scale-110 hover:shadow-2xl hover:shadow-black focus-visible:z-10 focus-visible:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:w-72`}
    >
      {Icon && <Icon className="absolute -bottom-3 -right-3 text-white/20" size={110} aria-hidden="true" />}
      {icons.length > 0 && (
        <div className="absolute left-3 top-3 flex gap-1.5">
          {icons.slice(0, 4).map((n) => (
            <span key={n} title={n} className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55">
              <TechIcon name={n} size={17} />
            </span>
          ))}
        </div>
      )}
      {badge && (
        <span className="absolute right-3 top-3 rounded bg-black/55 px-2 py-0.5 text-[11px] font-bold">
          {badge}
        </span>
      )}
      <h3 className="relative font-bold leading-tight">{title}</h3>
      {subtitle && <p className="relative mt-1 truncate text-xs text-white/70">{subtitle}</p>}
    </button>
  );
}

export default Card;
