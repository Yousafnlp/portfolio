import React from "react";
import { FiGithub } from "react-icons/fi";
import ProjectItem from "../components/commen/ProjectItem";
import { projects, sideProjects } from "../data";
import SectionHeading from "../components/commen/SectionHeading";

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto w-full">
        <SectionHeading
          eyebrow="Selected work"
          title="Featured"
          accent="projects"
          subtitle="Live products and full stack builds, from clinic SaaS to AI voice and WhatsApp automation."
        />

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {projects.map((project) => (
            <ProjectItem
              key={project.link}
              image={project.image}
              link={project.link}
            />
          ))}
        </div>

        <div className="flex items-center gap-4 mt-20 mb-8">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
          <h3 className="text-[11px] uppercase tracking-[0.28em] text-neutral-500">
            Full stack &amp; automation builds
          </h3>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
        </div>
        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {sideProjects.map((project, index) => (
            <div
              key={project.title}
              className="glass-card card-hover group p-6 sm:p-7 flex flex-col gap-5"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="font-serif italic text-lg accent-text leading-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h4>
                </div>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    title="View code on GitHub"
                    className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] text-neutral-400 hover:text-white hover:border-white/25 hover:bg-white/[0.07] transition-all duration-300"
                  >
                    <FiGithub className="text-base" />
                  </a>
                )}
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
