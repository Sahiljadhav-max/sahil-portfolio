import type { CaseStudy } from "@/types/case-study";

export const autonomousWebOpsCaseStudy: CaseStudy = {
  slug: "autonomous-web-ops",

  title: "Autonomous Web Operations Agent",

  subtitle:
    "AI-Powered Browser Automation for Competitor Intelligence",

  category: "Agentic AI",

  status: "Completed",

  overview:
    "An AI-powered web operations agent designed to automate competitor monitoring through intelligent task planning, controlled browser execution, structured data extraction, and evidence-based reporting within a simulated travel industry environment.",

  role: "Project Developer — AI Planning and Browser Automation",

  technologies: [
    "Python",
    "FastAPI",
    "Playwright",
    "DeepSeek",
    "BeautifulSoup",
    "Pydantic",
    "SQLite",
    "Streamlit",
    "Agentic AI",
    "REST APIs",
  ],

  problem: {
    title: "The Problem",

    description:
      "Competitor monitoring often involves repetitive manual website navigation, information collection, and comparison. Conventional scraping approaches can struggle with interactive websites and changing workflows.",

    points: [
      "Repetitive manual competitor monitoring.",
      "Interactive websites requiring navigation and authentication.",
      "Inconsistent data structures across workflows.",
      "Limited transparency in traditional automation.",
      "Need for human oversight during sensitive operations.",
    ],
  },

  solution: {
    title: "The Solution",

    description:
      "The agent converts user-defined monitoring objectives into structured execution plans, performs controlled browser operations, and transforms extracted information into actionable insights.",

    points: [
      "Generate structured execution plans using an LLM.",
      "Require human approval before executing plans.",
      "Perform browser operations through Playwright.",
      "Pause execution when human authentication is required.",
      "Extract and validate structured competitor information.",
      "Generate summaries grounded in extracted records.",
    ],
  },

  architecture: {
    title: "System Architecture",

    description:
      "The application uses a modular architecture that separates task management, AI planning, browser execution, data extraction, and reporting.",

    points: [
      "Streamlit interface for task creation and monitoring",
      "FastAPI backend for workflow orchestration",
      "DeepSeek-powered structured plan generation",
      "Human approval and execution controls",
      "Playwright browser automation",
      "BeautifulSoup data extraction",
      "Pydantic schema validation",
      "SQLite persistence",
      "Python-based comparison and AI-generated summaries",
    ],
  },

  features: {
    title: "Key Features",

    description:
      "Designed to demonstrate intelligent web operations with controlled autonomy, transparency, and human oversight.",

    points: [
      "AI-generated execution plans",
      "Human-in-the-loop plan approval",
      "Automated browser navigation",
      "Authentication pause and resume",
      "Competitor offer monitoring",
      "Campaign monitoring",
      "Hotel monitoring",
      "Structured data extraction and validation",
      "Execution status tracking",
      "Evidence-based reporting",
      "Domain allowlist enforcement",
      "Mock and live AI planning modes",
    ],
  },

  results: {
    title: "Results and Outcomes",

    description:
      "The project demonstrated an end-to-end AI-assisted competitor monitoring pipeline within a controlled mock travel website environment.",

    points: [
      "Implemented three competitor monitoring workflows.",
      "Integrated AI planning with browser automation.",
      "Established human approval before plan execution.",
      "Implemented authentication pause and resume.",
      "Connected the frontend to backend workflow APIs.",
      "Generated structured competitor monitoring results.",
      "Restricted browser execution to permitted domains.",
    ],
  },

  metrics: [
    {
      value: "3",
      label: "Monitoring Workflows",
      description:
        "Offers, campaigns, and hotels.",
    },
    {
      value: "2",
      label: "AI Execution Modes",
      description:
        "Mock and live AI planning.",
    },
    {
      value: "2",
      label: "Human Oversight Mechanisms",
      description:
        "Plan approval and authentication intervention.",
    },
  ],

  images: [],

  links: [
    {
      label: "View Source Code",
      href: "https://github.com/Sahiljadhav-max/makemytrip-autonomous-web-ops-agent",
    },
  ],

  limitations: [
    "Demonstrated primarily using controlled mock websites.",
    "Real-world website compatibility has not been comprehensively evaluated.",
    "Authentication challenges may require human intervention.",
    "Browser workflows may require updates when website structures change.",
    "Live AI planning depends on external LLM availability.",
    "No formal production-scale performance benchmark has been established.",
  ],

  futureImprovements: [
    "API-first integration where official APIs are available",
    "Expanded monitoring workflow support",
    "Improved browser execution resilience",
    "Scheduled competitor monitoring",
    "Historical competitor trend analysis",
    "Expanded evaluation across permitted websites",
  ],
};