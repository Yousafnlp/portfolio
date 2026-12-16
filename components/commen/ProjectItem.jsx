/* eslint-disable @next/next/no-img-element */
import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const ProjectItem = ({ image, link }) => {
  const host = new URL(link).hostname.replace("www.", "");
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card card-hover p-2.5 group block"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      <div className="overflow-hidden rounded-xl border border-white/5">
        <img
          src={image}
          alt={host}
          className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-center justify-between px-3 pt-4 pb-2">
        <span className="text-sm text-neutral-400 truncate">{host}</span>
        <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 text-sm font-medium text-white/80 group-hover:text-white transition-colors">
          View live
          <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
};

export default ProjectItem;
