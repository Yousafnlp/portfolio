import React from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import ProjectItem from "../components/commen/ProjectItem";
import { projects, sideProjects } from "../data";

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="section-title">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectItem
              key={project.link}
              image={project.image}
              link={project.link}
            />
          ))}
        </div>

        <h3 className="text-xl text-neutral-400 text-center mt-14 mb-6">
          Full Stack &amp; Automation Projects
        </h3>
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {sideProjects.map((project) => (
            <div
              key={project.title}
              className="glass-card p-5 sm:p-6 flex flex-col gap-4 hover:border-white/20 transition-colors duration-300"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              <h4 className="text-lg font-bold glass-text">{project.title}</h4>
              <p className="text-sm text-neutral-500 leading-relaxed font-medium">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
              {(project.github || project.live) && (
                <div className="flex items-center gap-5 mt-auto pt-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors"
                    >
                      <FiGithub />
                      Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-white/70 hover:text-white transition-colors"
                    >
                      Live
                      <FiArrowUpRight />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
