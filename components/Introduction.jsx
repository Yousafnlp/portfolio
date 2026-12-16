/* eslint-disable @next/next/no-img-element */
import dynamic from "next/dynamic";
import React from "react";
import { FiArrowDown, FiArrowRight, FiDownload } from "react-icons/fi";
import { socialLinks } from "../data/SocialLinks";
import { TechIcons } from "../data/TechIcons";

const DynamicHeader = dynamic(() => import("./HeaderTypeAnimation"), {
  loading: () => <span className="text-white/80">Full Stack Developer · AI Products</span>,
  ssr: false,
});

const Introduction = () => {
  return (
    <div className="text-center flex flex-col items-center animate-fade-in">
      <div className="relative mb-8">
        <div className="absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgba(214,184,138,0.25),transparent)] blur-xl" />
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[2px] bg-gradient-to-br from-[#f3e3c3] via-white/20 to-[#a8875a]">
          <img
            src="/assets/avatar.png"
            alt="Yousaf Ijaz"
            className="w-full h-full object-cover rounded-full border-4 border-[#060608]"
          />
        </div>
      </div>

      <div className="inline-flex items-center gap-3 h-9 pl-3 pr-4 mb-8 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md text-xs text-neutral-300">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-pulse-dot" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Open to remote roles
        <span className="h-3 w-px bg-white/15" />
        <span className="text-neutral-400">~3 years experience</span>
      </div>

      <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.045em] leading-[0.95] mb-6">
        <span className="glass-text">Hi, I&apos;m</span>{" "}
        <span className="font-serif italic font-normal tracking-[-0.01em] accent-text pr-2">
          Yousaf Ijaz
        </span>
      </h1>

      <div className="text-lg sm:text-xl md:text-2xl h-8 md:h-10 mb-6 font-medium">
        <DynamicHeader />
      </div>

      <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
        Full stack developer building AI products. At work I ship enterprise
        AI apps with React 19, Next.js and TypeScript, from AI chat
        experiences to security dashboards. On the side I build LLM-powered
        WhatsApp bots and AI voice agents with Node.js.
      </p>

      <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap mb-8">
        <a href="/Muhammad_Yousaf_Ijaz_CV.pdf" download className="btn-primary">
          Download CV
          <FiDownload />
        </a>
        <a href="#projects" className="btn-secondary group">
          View projects
          <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className="flex items-center justify-center gap-6 flex-wrap mb-14 text-sm">
        {socialLinks.map((item) => (
          <a
            key={item.link}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-neutral-500 hover:text-white transition-colors duration-300"
          >
            <span className="text-base">{item.icon}</span>
            {item.text}
          </a>
        ))}
      </div>

      <div className="w-full max-w-3xl mb-12">
        <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-600 mb-5">
          Daily stack
        </p>
        <div className="flex items-center justify-center gap-6 sm:gap-8 flex-wrap">
          {TechIcons.map((icon) => {
            const IconComponent = icon.component;
            return (
              <IconComponent
                key={icon.name}
                title={icon.name}
                className="text-2xl md:text-3xl text-neutral-600 hover:text-neutral-200 transition-colors duration-300"
              />
            );
          })}
        </div>
      </div>

      <a
        href="#about"
        className="flex flex-col items-center gap-2 text-neutral-600 hover:text-neutral-300 transition-colors"
      >
        <span className="text-[11px] uppercase tracking-[0.28em]">Scroll</span>
        <FiArrowDown className="animate-bounce-on-hover" />
      </a>
    </div>
  );
};

export default Introduction;
