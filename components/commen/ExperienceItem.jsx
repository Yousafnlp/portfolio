const ExperienceItem = ({
  index,
  title,
  years,
  description,
  highlights,
  institute,
}) => {
  const isLeft = index % 2 === 0;
  return (
    <div className="relative flex items-start">
      <div className="absolute left-3 md:left-1/2 -translate-x-1/2 w-5 h-5 md:w-6 md:h-6 rounded-full bg-black/50 backdrop-blur-sm border border-accent/60 z-10 flex items-center justify-center ring-4 ring-accent/10 bg-[#060608]">
        <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(214,184,138,0.8)]" />
      </div>

      <div
        className={`w-full md:w-[calc(50%-3.5rem)] ml-10 md:ml-0 ${
          isLeft ? "md:mr-auto" : "md:ml-auto"
        }`}
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <div className="glass-card card-hover p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight glass-text">
              {institute}
            </h3>
            <span className="chip whitespace-nowrap">{years}</span>
          </div>
          <p className="text-sm sm:text-base accent-text font-medium mb-4 w-fit">
            {title}
          </p>
          <p className="text-neutral-400 text-sm leading-relaxed">
            {description}
          </p>
          {highlights?.length > 0 && (
            <ul className="mt-5 pt-5 border-t border-white/[0.06] space-y-2.5 list-disc pl-5 text-neutral-400 text-sm leading-relaxed marker:text-accent/70">
              {highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExperienceItem;
