import React from "react";
import SectionHeading from "../components/commen/SectionHeading";

const skillGroups = [
  {
    title: "Core",
    skills: [
      "React 19",
      "Next.js 16 (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Styling & UI",
    skills: [
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Base UI",
      "Framer Motion",
      "Storybook",
      "next-themes",
    ],
  },
  {
    title: "State & Data",
    skills: [
      "Redux Toolkit",
      "TanStack Query",
      "TanStack Table",
      "nuqs",
      "Axios",
    ],
  },
  {
    title: "Forms & Validation",
    skills: ["React Hook Form", "Zod", "Formik", "Yup"],
  },
  {
    title: "Rich Content & Charts",
    skills: [
      "Tiptap",
      "CodeMirror",
      "React Markdown",
      "Mermaid",
      "D3",
      "Recharts",
      "ApexCharts",
      "PDF.js",
      "WaveSurfer.js",
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      "Node.js",
      "Express",
      "Next.js API Routes",
      "REST APIs",
      "Webhooks",
      "JWT Auth",
      "MongoDB (Mongoose)",
      "PostgreSQL (Neon)",
    ],
  },
  {
    title: "AI & Integrations",
    skills: [
      "Generative AI",
      "LLM Integration",
      "AI Agents",
      "Prompt Engineering",
      "Google Gemini API",
      "ElevenLabs Agents",
      "LLM Chat Interfaces",
      "WhatsApp Business API",
      "Google Sheets API",
      "YouTube Data API",
      "Instagram Graph API",
    ],
  },
  {
    title: "Auth, Payments & i18n",
    skills: ["NextAuth", "Azure Sign-In", "Stripe", "next-intl"],
  },
  {
    title: "Tooling & Testing",
    skills: [
      "pnpm Workspaces (Monorepo)",
      "Git",
      "GitLab",
      "Vitest",
      "oxlint",
      "Prettier",
      "Husky",
      "Changesets",
    ],
  },
  {
    title: "AI-Assisted Development",
    skills: ["Claude Code", "OpenAI Codex", "Cursor"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto w-full">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills &"
          accent="tools"
          subtitle="The stack I use to ship enterprise AI products and full stack side projects."
        />

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="glass-card card-hover p-5 sm:p-6"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              <h4 className="text-[11px] uppercase tracking-[0.24em] font-medium mb-4 text-center text-accent/80">
                {group.title}
              </h4>
              <div className="flex flex-wrap gap-2 justify-center">
                {group.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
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

export default Skills;
