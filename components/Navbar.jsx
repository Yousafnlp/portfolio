"use client";
import React, { useEffect, useState } from "react";
import menuItems from "../data/Menu";

const Navbar = () => {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = menuItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 animate-slide-in">
      <div className="w-full sm:w-auto border border-white/10 rounded-full p-1.5 bg-[#0b0b0e]/70 backdrop-blur-xl shadow-[0_10px_40px_-12px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="flex items-center justify-between sm:justify-center gap-0.5 sm:gap-1 overflow-x-auto">
          {menuItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs md:text-[13px] font-medium whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? "bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    : "text-neutral-500 hover:text-neutral-200"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
