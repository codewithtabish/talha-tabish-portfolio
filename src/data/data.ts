export const IMG = "/images/experties"; // matches your folder name

export const AREAS = [
  { title: "Full-Stack Web Development", file: "full-stack-web-development",
    text: "Building modern, scalable web applications with thoughtful interfaces, robust backend systems and well-structured architectures.",
    tags: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma"] },
  { title: "Mobile Application Development", file: "mobile-application-development",
    text: "Developing cross-platform mobile applications with intuitive experiences, reliable integrations and scalable architecture.",
    tags: ["React Native", "Expo", "Android", "TypeScript", "PostgreSQL"] },
  { title: "AI & Intelligent Applications", file: "ai-intelligent-applications",
    text: "Building intelligent experiences through AI integrations, language models, automated workflows and agent-based systems.",
    tags: ["Python", "FastAPI", "LangChain", "LangGraph", "AI APIs"] },
  { title: "Backend & API Engineering", file: "backend-api-engineering",
    text: "Developing reliable backend services, structured APIs, authentication, database integrations and application logic.",
    tags: ["Node.js", "Express.js", "Python", "FastAPI", "PostgreSQL", "Prisma"] },
  { title: "Cloud Infrastructure & DevOps", file: "cloud-infrastructure-devops",
    text: "Working with cloud infrastructure, deployment, containerisation and development workflows to support reliable products.",
    tags: ["AWS", "Google Cloud", "Docker", "Git", "GitHub"] },
  { title: "Integrations & Digital Systems", file: "integrations-digital-systems",
    text: "Connecting applications with payments, authentication, subscriptions, communication platforms and third-party services.",
    tags: ["Amazon Cognito", "LiveKit", "Safepay", "RevenueCat", "REST APIs"] },
];

export const STEPS = [
  ["Discover", "Understand the problem, identify opportunities and set objectives."],
  ["Architect", "Plan the structure, select technologies and define the approach."],
  ["Build", "Develop interfaces, backend services, integrations and features."],
  ["Refine", "Test, improve and prepare the product for real-world use."],
];

export const STACK = [
  ["Frontend", ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS"]],
  ["Backend", ["Node.js", "Express.js", "Python", "FastAPI"]],
  ["Database", ["PostgreSQL", "Prisma"]],
  ["Mobile", ["React Native", "Expo", "Android"]],
  ["Cloud & DevOps", ["AWS", "Google Cloud", "Docker", "Git", "GitHub"]],
  ["AI Engineering", ["LangChain", "LangGraph", "AI APIs"]],
] as const;
