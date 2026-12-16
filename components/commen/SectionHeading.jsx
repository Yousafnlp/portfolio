import React from "react";

const SectionHeading = ({ eyebrow, title, accent, subtitle }) => {
  return (
    <div
      className="text-center mb-12 sm:mb-16"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.04em] leading-[1.05]">
        <span className="glass-text">{title}</span>
        {accent && (
          <>
            {" "}
            <span className="font-serif italic font-normal tracking-[-0.01em] accent-text pr-1">
              {accent}
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="mt-5 text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
