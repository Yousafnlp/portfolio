"use client";
import { TypeAnimation } from "react-type-animation";

const HeaderTypeAnimation = () => {
  return (
    <TypeAnimation
      sequence={[
        "Full Stack Developer · AI Products",
        1200,
        "React & Next.js Developer",
        1200,
        "LLM Chat Apps & AI Voice Agents",
        1200,
        "Node.js Developer",
        1200,
      ]}
      wrapper="span"
      speed={50}
      className="text-neutral-200 tracking-tight"
      repeat={Infinity}
    />
  );
};

export default HeaderTypeAnimation;
