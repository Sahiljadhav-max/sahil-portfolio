import type { CaseStudy } from "@/types/case-study";

export const contextCleanCaseStudy: CaseStudy = {
  slug: "contextclean",

  title: "ContextClean",

  subtitle: "Context-Aware AI Data Cleaning Assistant",

  category: "Generative AI",

  status: "Completed",

  overview:
    "ContextClean is an AI-powered data cleaning assistant that investigates data quality issues, interprets their context, and executes validated cleaning operations while preserving legitimate data.",

  role: "Solo Developer",

  technologies: [
    "Python",
    "Pandas",
    "NumPy",
    "Streamlit",
    "DeepSeek",
    "LLM Integration",
    "Agentic AI",
    "Pytest",
  ],

  problem: {
    title: "The Problem",

    description:
      "Traditional data cleaning techniques often rely on predefined statistical rules without understanding the context behind individual data quality issues.",

    points: [
      "Missing values may represent legitimate business conditions.",
      "Statistical outliers are not necessarily incorrect values.",
      "Automatic category normalization can alter valid information.",
      "Blind cleaning operations can introduce new errors into datasets.",
    ],
  },

  solution: {
    title: "The Solution",

    description:
      "ContextClean combines deterministic data profiling with AI-driven investigation and controlled execution to make evidence-based cleaning decisions.",

    points: [
      "Detect data quality issues using deterministic profiling.",
      "Investigate detected issues using analytical tools.",
      "Interpret contextual evidence through an LLM.",
      "Automatically execute validated, low-risk cleaning operations.",
      "Preserve legitimate values and flag ambiguous issues for review.",
    ],
  },

  architecture: {
    title: "System Architecture",

    description:
      "The system follows a modular pipeline that separates issue detection, AI reasoning, validation, and execution.",

    points: [
      "CSV ingestion and dataset profiling",
      "Deterministic issue detection",
      "AI investigation and analytical tool calling",
      "Evidence-based structured decisions",
      "Operation validation and safety checks",
      "Controlled cleaning execution",
      "Audit trail and benchmark evaluation",
    ],
  },

  features: {
    title: "Key Features",

    description:
      "Designed to automate data cleaning without sacrificing data integrity or transparency.",

    points: [
      "Automated dataset profiling",
      "Semantic column type inference",
      "Six categories of data quality issue detection",
      "Context-aware AI investigation",
      "Evidence-backed cleaning decisions",
      "Controlled autonomous execution",
      "Human review for ambiguous issues",
      "Before-and-after dataset comparison",
      "Detailed cleaning audit trail",
      "Cleaned CSV export",
      "Dark and light interface themes",
      "Mock and live AI execution modes",
    ],
  },

  results: {
    title: "Results and Evaluation",

    description:
      "ContextClean was evaluated against a conventional rule-based cleaning baseline using three controlled synthetic benchmark datasets covering e-commerce, employee records, and inventory management.",

    points: [
      "Correct cell corrections improved from 9 to 10.",
      "Incorrect cell modifications decreased from 46 to 0.",
      "Cell correction precision improved from 16.36% to 100%.",
      "Cell correction recall improved from 81.82% to 90.91%.",
      "Autonomous error resolution improved from 84.62% to 92.31%.",
      "All designated protected cells were preserved.",
      "All 18 expected issue-group decisions were correctly classified.",
      "All three live benchmark runs completed successfully.",
    ],
  },

  metrics: [
    {
      value: "100%",
      label: "Cell Correction Precision",
      description:
        "All executed cell corrections were correct in the benchmark.",
    },
    {
      value: "92.31%",
      label: "Autonomous Error Resolution",
      description:
        "12 of 13 expected cell and row errors resolved.",
    },
    {
      value: "0",
      label: "Incorrect Cell Modifications",
      description:
        "Reduced from 46 incorrect baseline modifications.",
    },
    {
      value: "100%",
      label: "Protected Cell Preservation",
      description:
        "All designated protected cells remained unchanged.",
    },
  ],

  images: [
    {
      src: "/images/projects/contextclean/01_upload.png",
      alt: "ContextClean dataset upload interface",
      caption: "Upload a CSV dataset to begin the cleaning workflow.",
    },
    {
      src: "/images/projects/contextclean/02_investigation.png",
      alt: "ContextClean AI investigation interface",
      caption: "AI investigation and evidence-based cleaning decisions.",
    },
    {
      src: "/images/projects/contextclean/03_results.png",
      alt: "ContextClean cleaning results interface",
      caption: "Review the results of the cleaning workflow.",
    },
    {
      src: "/images/projects/contextclean/04_audit.png",
      alt: "ContextClean audit interface",
      caption: "Inspect the audit trail of cleaning decisions and operations.",
    },
    {
      src: "/images/projects/contextclean/01_cleaning_performance.png",
      alt: "Cleaning performance benchmark chart",
      caption: "Cleaning performance compared with the conventional baseline.",
    },
    {
      src: "/images/projects/contextclean/02_incorrect_modifications.png",
      alt: "Incorrect modifications benchmark chart",
      caption: "Comparison of incorrect cell modifications.",
    },
    {
      src: "/images/projects/contextclean/03_data_preservation.png",
      alt: "Data preservation benchmark chart",
      caption: "Comparison of data preservation across the benchmark datasets.",
    },
  ],

  links: [
    {
      label: "View Source Code",
      href: "https://github.com/Sahiljadhav-max/contextclean-ai",
    },
  ],

  limitations: [
    "Evaluation was conducted on three controlled synthetic datasets.",
    "Benchmark results do not establish universal real-world accuracy.",
    "Live AI reasoning depends on external LLM availability.",
    "Ambiguous issues may require human review.",
    "The current implementation focuses on CSV datasets.",
  ],

  futureImprovements: [
    "Evaluation on larger real-world datasets",
    "Support for additional file formats",
    "Domain-specific validation rules",
    "Additional LLM provider integrations",
    "Database and enterprise data source integrations",
  ],
};