"use client";
import { TypeAnimation } from "react-type-animation";

const HeaderTypeAnimation = () => {
  return (
    <TypeAnimation
      sequence={[
        "Full Stack Developer",
        1000,
        "React & Next.js Developer",
        1000,
        "Frontend for AI Products",
        1000,
        "Node.js Developer",
      ]}
      wrapper="span"
      speed={50}
      className="text-white/80 font-medium tracking-wide"
      repeat={Infinity}
    />
  );
};

export default HeaderTypeAnimation;
