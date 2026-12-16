
export const educationData = [
    {
      title: "Bachelors:",
      description: "Computer Science",
      institute: "Government College University, Lahore",
    },
    {
      title: "Intermediate:",
      description: "ICS",
      institute: "Government College University, Lahore",
    },
    {
      title: "Matriculation:",
      description: "Science",
      institute: "St. Anthony's High School, Lahore",
    },
  ];
  
  export const experienceData = [
    {
      title: "Senior Frontend Developer",
      years: "March 2024-Present",
      institute: "SparkAI",
      description:
        "Lead frontend developer on SparkAI's enterprise AI products, built as Next.js and React 19 apps in pnpm monorepos.",
      highlights: [
        "PromptPrivacy (AI privacy and security platform): lead contributor to the user and admin portals (3,000+ commits), owning features from design handoff to production.",
        "Built the AI chat experience: file and PDF uploads with previews, upload progress and cancellation, vault attachments, incognito chats and bulk deletion.",
        "Built security and compliance modules: Vector Vault, data retention workflows and CTEM vulnerability dashboards with server-side sorting.",
        "Made large data tables load and scroll faster with infinite and paginated loading, and cut redundant API calls through TanStack Query caching.",
        "T-WISE (AI troubleshooting assistant): second-largest contributor. Built the Overview dashboard, escalations workflow and OTP login, shipped in four languages.",
        "Contribute to the shared React component library (private npm registry, Storybook), review code and mentor junior developers.",
      ],
    },
    {
      title: "Frontend Developer Intern",
      years: "December 2023-January 2024",
      institute: "Argon Tech",
      description:
        "Assisted with frontend development tasks in a professional software team.",
    },
    {
      title: "Trainee, MERN Stack Development",
      years: "June 2024-September 2024",
      institute: "PNY Trainings",
      description:
        "Full stack training in React, Next.js, Node.js, Express, MongoDB and Tailwind CSS, building several full stack practice projects.",
    },
  ];

  export const projects = [
    {
      image: "/assets/daesthetics.png",
      link: "https://daesthetics.pk/",
    },
    {
      image: "/assets/daesthetics-management.png",
      link: "https://d-aesthetics-management.netlify.app/dashboard",
    },
  ];
  
  export const sideProjects = [
    {
      title: "d.Aesthetics Clinic Manager",
      stack: ["Next.js", "TypeScript", "Express", "MongoDB", "shadcn/ui"],
      description:
        "Full stack SaaS for aesthetics clinics: lead to CRM to appointment to client record to invoice, plus staff, payroll, expenses and multiple branches. Three roles with role-based menus and API access, and a JWT-secured REST API.",
      github: "https://github.com/Yousafnlp/d-aesthetics-clinic-manager",
      live: "https://d-aesthetics-management.netlify.app/dashboard",
    },
    {
      title: "WhatsApp AI Sales and Booking Bot",
      stack: ["TypeScript", "Node.js", "Gemini API", "PostgreSQL", "Google Sheets API"],
      description:
        "Qualifies leads on WhatsApp, answers objections, books paid sessions and logs every contact to a Google Sheets CRM. Daily send limits, follow-ups, model fallback and human handoff.",
    },
    {
      title: "AI Cold-Calling Pipeline",
      stack: ["Node.js", "Express", "ElevenLabs Agents", "SIP", "Zod"],
      description:
        "Cleans and scores leads from a spreadsheet, submits batch calls to an Urdu-speaking voice agent over SIP, and writes outcomes back through an HMAC-verified webhook. Covered by 74 offline tests.",
    },
    {
      title: "Social Video Publisher",
      stack: ["Node.js", "YouTube Data API", "Instagram Graph API", "Dropbox", "Vercel Cron"],
      description:
        "Reads a content calendar from Google Sheets, pulls videos from Dropbox and publishes on schedule to YouTube, Instagram and TikTok, retrying failed platforms on the next run.",
      github: "https://github.com/Yousafnlp/posting_automation",
    },
    {
      title: "AutoSilenceCut (Premiere Pro extension)",
      stack: ["JavaScript", "Adobe CEP", "ExtendScript", "FFmpeg"],
      description:
        "Premiere Pro panel that finds silences in the sequence audio with FFmpeg and cuts them from the timeline automatically, with adjustable threshold and minimum duration.",
      github: "https://github.com/Yousafnlp/autosilencecut",
    },
    {
      title: "E-Commerce Web Application",
      stack: ["React", "Next.js", "TypeScript", "Redux", "Tailwind CSS"],
      description:
        "Final year project: storefront with product catalog, cart, checkout flow and REST API integration.",
      github: "https://github.com/Yousafnlp/ecommerce-fyp",
    },
  ];

  export const serviceItems = [
    {
      title: "Web Development",
      description:
        "I build custom websites that are tailored to your needs. I use the latest technologies to ensure that your website is fast, secure, and scalable.",
    },
    {
      title: "Frontend Web Development",
      description:
        "I create websites that provide a seamless user experience. My websites are optimized for performance and usability. I will convert any figma design into a website",
    },
    {
      title: "Backend Development",
      description:
        "I create backend systems that are tailored to your needs. I use the latest technologies to ensure that your website is fast, secure, and scalable.",
    },
  ];
