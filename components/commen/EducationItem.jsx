const EducationItem = ({ title, description, institute }) => {
  return (
    <div
      className="glass-card card-hover p-6 text-center flex flex-col gap-2"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      <span className="text-[11px] text-accent/80 uppercase tracking-[0.24em]">
        {title.replace(":", "")}
      </span>
      <h4 className="text-lg font-semibold tracking-tight glass-text">{description}</h4>
      <p className="text-sm text-neutral-500">{institute}</p>
    </div>
  );
};
export default EducationItem;
