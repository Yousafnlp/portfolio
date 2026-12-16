import React from "react";
import { educationData } from "../data";
import EducationItem from "../components/commen/EducationItem";
import SectionHeading from "../components/commen/SectionHeading";

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto w-full">
        <SectionHeading eyebrow="Who I am" title="About" accent="me" />

        <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          I&apos;m a <span className="text-white">Full Stack Developer</span>{" "}
          building <span className="text-white">AI products</span>. I build{" "}
          <span className="text-white">AI chat experiences</span>,{" "}
          <span className="text-white">AI voice agents</span>,{" "}
          <span className="text-white">data-heavy dashboards</span> and{" "}
          <span className="text-white">shared component libraries</span>, with
          a focus on <span className="text-white">clean, performant code</span>.
        </p>

        <h3 className="text-[11px] uppercase tracking-[0.28em] text-neutral-500 text-center mb-6">Education</h3>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {educationData.map((item) => (
            <EducationItem
              key={item.title}
              title={item.title}
              description={item.description}
              institute={item.institute}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
