export const featuredProjects = [
  {
    id: "contextclean",
    number: "01",
    title: "ContextClean",
    subtitle: "Context-Aware AI Data Cleaning Assistant",
    category: "Generative AI",
    status: "Completed",

    description:
      "An AI-powered data cleaning assistant that investigates data quality issues, makes context-aware decisions and executes validated corrections while preserving meaningful data.",

    technologies: [
      "Python",
      "Pandas",
      "Streamlit",
      "DeepSeek",
      "Pydantic",
    ],

    metrics: [
      {
        value: "100%",
        label: "Correction Precision",
      },
      {
        value: "92.31%",
        label: "Autonomous Error Resolution",
      },
      {
        value: "0",
        label: "Incorrect Cell Modifications",
      },
    ],

    metricsNote: "Results across three synthetic benchmark datasets.",

    caseStudyUrl: "/projects/contextclean",
    githubUrl: "https://github.com/Sahiljadhav-max/contextclean-ai",
    image: "/images/projects/contextclean/02_investigation.png",
  },

  {
    id: "autonomous-web-agent",
    number: "02",
    title: "Autonomous Web Operations Agent",
    subtitle: "AI-Powered Competitor Monitoring",
    category: "Agentic AI",
    status: "Completed",

    description:
      "An autonomous browser operations agent that plans, executes and monitors competitor intelligence workflows on controlled travel websites, with structured extraction and human intervention when required.",

    technologies: [
      "Python",
      "FastAPI",
      "Playwright",
      "DeepSeek",
      "Streamlit",
      "SQLite",
    ],

    metrics: [
      {
        value: "3",
        label: "Monitoring Workflows",
      },
      {
        value: "AI",
        label: "Dynamic Planning",
      },
      {
        value: "HITL",
        label: "Human-in-the-Loop",
      },
    ],

    metricsNote: "Demonstrated using controlled mock travel websites.",

    caseStudyUrl: "/projects/autonomous-web-ops",
    githubUrl:
      "https://github.com/Sahiljadhav-max/makemytrip-autonomous-web-ops-agent",
    image: "",
  },
];