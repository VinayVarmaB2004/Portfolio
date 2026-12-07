
import TechIcon from "./TechIcon";

function Card({
  title,
  subtitle,
  badge,
  gradient,
  icons = [],
  icon: Icon,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex aspect-[5/3] w-full min-w-0 flex-col justify-end overflow-hidden rounded-xl bg-gradient-to-br ${gradient} p-6 text-left text-white transition duration-300 hover:z-10 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:aspect-[5/3] md:p-7`}
    >
      {Icon && (
        <Icon
          className="absolute -bottom-3 -right-3 text-white/20"
          size={125}
          aria-hidden="true"
        />
      )}

      {icons.length > 0 && (
        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
          {icons.slice(0, 4).map((n) => (
            <span
              key={n}
              title={n}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/55"
            >
              <TechIcon name={n} size={19} />
            </span>
          ))}
        </div>
      )}

      {badge && (
        <span className="absolute right-5 top-5 rounded bg-black/55 px-3 py-1 text-xs font-bold">
          {badge}
        </span>
      )}

      <h3 className="relative text-lg font-bold leading-tight md:text-xl">
        {title}
      </h3>

      {subtitle && (
        <p className="relative mt-2 text-sm text-white/75">
          {subtitle}
        </p>
      )}
    </button>
  );
}

export default Card;
