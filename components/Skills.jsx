"use client";

import { useState } from "react";

const skillData = {
  ml: {
    title: "Machine Learning & Deep Learning",
    description: "Core modelling stack, used across classification, regression and representation learning.",
    tools: ["Python", "PyTorch", "scikit-learn", "NumPy", "Pandas", "CNNs", "Transformers", "Optuna", "Cross-validation", "Model evaluation"],
  },
  research: {
    title: "Research focus",
    description: "The methods at the heart of my PhD, which I am studying and building on now.",
    tools: ["Self-supervised learning", "Contrastive learning", "Multimodal fusion", "Federated learning", "Label-efficient learning", "Foundation models"],
  },
  data: {
    title: "Biomedical & Biological Data",
    description: "Data types I have worked with in earlier research.",
    tools: ["Physiological signals (EEG/LFP)", "Signal processing", "Genomic data (SNPs)", "High-dimensional data", "Clustering (UMAP, HDBSCAN)"],
  },
  eng: {
    title: "Research Engineering",
    description: "Tooling for reproducible experiments and research demos.",
    tools: ["Linux", "Bash", "SLURM / HPC", "Git", "Docker", "YAML experiment configs", "SQL", "FastAPI", "Streamlit", "React / Next.js"],
  },
  ai: {
    title: "Responsible AI",
    description: "Making medical AI trustworthy, private and explainable.",
    tools: ["Privacy-preserving ML", "Explainability (Grad-CAM)", "RAG", "Factuality & hallucination evaluation"],
  },
};

const tabs = [
  { key: "research", label: "Research focus" },
  { key: "ml", label: "ML & Deep Learning" },
  { key: "data", label: "Biomedical data" },
  { key: "eng", label: "Research engineering" },
  { key: "ai", label: "Responsible AI" },
];

const Skills = () => {
  const [active, setActive] = useState("research");
  const { title, description, tools } = skillData[active];

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-secondary">Toolkit</p>
      <h2 className="mb-10 text-3xl font-bold text-base-content sm:text-4xl">Skills</h2>

      <div className="flex flex-col gap-8 md:flex-row">
        <div className="flex w-full flex-wrap gap-3 md:w-1/3 md:flex-col md:gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`w-full border px-4 py-2 text-left text-sm font-semibold transition-all ${
                active === tab.key
                  ? "border-secondary bg-secondary text-base-100"
                  : "border-secondary/40 text-base-content hover:bg-secondary/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="w-full space-y-4 border border-secondary/40 bg-base-200/60 p-6">
          <h3 className="text-xl font-semibold text-base-content">{title}</h3>
          <p className="text-sm text-base-content/75">{description}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {tools.map((tool) => (
              <span key={tool} className="border border-secondary/40 px-2.5 py-1 text-xs font-medium text-base-content/90">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
