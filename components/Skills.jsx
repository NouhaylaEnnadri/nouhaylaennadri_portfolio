"use client";

import { useState } from "react";
import { FaBrain, FaChartLine, FaCloud, FaCode, FaGithub, FaServer } from "react-icons/fa";

const skillData = {
  ml: {
    title: "Machine Learning & Deep Learning",
    description:
      "Core modeling stack for regression, classification and high-dimensional biological data workflows.",
    tools: [
      "Python",
      "PyTorch",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "MLP",
      "CNN",
      "Transformers",
      "Optuna",
      "Cross-validation",
      "Ensemble methods",
      "Model evaluation",
    ],
  },
  bio: {
    title: "Bioinformatics & Biological Data",
    description:
      "Domain focus across genomic prediction, neural signals and biological machine learning.",
    tools: [
      "SNP marker data",
      "Genotype-to-phenotype modeling",
      "Population structure analysis",
      "Genomic PCA",
      "IBS relatedness",
      "EEG/LFP signal analysis",
      "Variant effect prediction fundamentals",
      "Genomic language model fundamentals",
    ],
  },
  data: {
    title: "Data Engineering & HPC",
    description:
      "Processing large datasets and running reproducible experiments on local and HPC environments.",
    tools: [
      "High-dimensional data processing",
      "Memory-mapped datasets",
      "YAML experiment configs",
      "SLURM",
      "Linux",
      "Bash",
      "SQL",
      "Data quality",
    ],
  },
  software: {
    title: "Software & Deployment",
    description:
      "Tools I use to ship research demos, APIs and interactive ML interfaces.",
    tools: [
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Django REST",
      "FastAPI",
      "Streamlit",
      "Docker",
      "Git",
      "CI/CD",
    ],
  },
  ai: {
    title: "NLP, RAG & Responsible AI",
    description:
      "Applied AI work with traceable retrieval, local inference and evaluation for reliability.",
    tools: [
      "Dense embeddings",
      "Semantic search",
      "RAG",
      "LLaMA-based models",
      "Ollama",
      "Factuality checks",
      "Hallucination risk evaluation",
      "Ethical AI review",
    ],
  },
};

const tabs = [
  { key: "ml", label: "ML & Deep Learning", icon: <FaBrain /> },
  { key: "bio", label: "Bio Data", icon: <FaChartLine /> },
  { key: "data", label: "Data & HPC", icon: <FaServer /> },
  { key: "software", label: "Software", icon: <FaCode /> },
  { key: "ai", label: "RAG & AI", icon: <FaCloud /> },
];

const Skills = () => {
  const [active, setActive] = useState("ml");
  const { title, description, tools } = skillData[active];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-10 text-3xl font-bold text-secondary sm:text-4xl">
        Skills & Tooling
      </h2>

      <div className="flex flex-col gap-8 md:flex-row">
        <div className="flex w-full flex-wrap gap-3 md:w-1/3 md:flex-col md:gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`flex w-full items-center gap-2 border px-4 py-2 text-left text-sm transition-all ${
                active === tab.key
                  ? "bg-secondary text-base-100"
                  : "border-secondary text-base-content hover:bg-secondary/10"
              }`}
            >
              {tab.icon}
              <span className="font-semibold">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="w-full space-y-4 border border-secondary bg-base-200 p-6 backdrop-blur-md">
          <h3 className="text-xl font-semibold text-base-content">{title}</h3>
          <p className="text-sm text-base-content/80">{description}</p>

          <div className="flex flex-wrap gap-2 pt-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-secondary/50 px-2.5 py-1 text-xs font-medium text-base-content/90"
              >
                {tool}
              </span>
            ))}
          </div>

          <a
            href="https://github.com/NouhaylaEnnadri"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center text-sm font-medium text-secondary hover:underline"
          >
            <FaGithub className="mr-2" />
            View my GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Skills;
