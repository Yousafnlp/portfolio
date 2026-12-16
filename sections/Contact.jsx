import React from "react";
import { FiMail } from "react-icons/fi";
import { socialLinks } from "../data/SocialLinks";
import SectionHeading from "../components/commen/SectionHeading";

const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-2xl mx-auto w-full">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's"
          accent="talk"
          subtitle="Open to full-time remote roles on React, Next.js and full stack product teams."
        />

        <div
          className="glass-card p-8 sm:p-12 flex flex-col items-center gap-7 text-center"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-500">Email me</p>
          <a
            href="mailto:yousafijazoffical@gmail.com"
            className="btn-primary text-sm sm:text-base"
          >
            <FiMail />
            yousafijazoffical@gmail.com
          </a>
          <div className="flex items-center gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.link}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                title={item.text}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.03] text-lg text-neutral-400 hover:text-white hover:border-white/25 transition-all duration-300"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-neutral-600 mt-12">
          © {new Date().getFullYear()} Yousaf Ijaz Munawar
        </p>
      </div>
    </section>
  );
};

export default Contact;
