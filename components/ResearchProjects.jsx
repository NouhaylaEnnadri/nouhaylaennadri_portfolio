"use client";

import { FaBrain, FaDna, FaHeartbeat, FaRobot } from "react-icons/fa";

const projects = [
  {
    title: "Genomic Prediction of Oil Palm Yield",
    context: "SelGenPalm Phase 3",
    icon: <FaDna />,
    description:
      "Designed MLP and chromosome-aware Transformer models for genotype-to-phenotype regression from 23,937 SNP markers, reaching weighted Pearson correlations of 0.554 and 0.643 on an independent cross-population test set.",
    tags: ["PyTorch", "Transformers", "Optuna", "SLURM", "Genomics"],
  },
  {
    title: "EEG Sleep-State Analysis",
    context: "Donders Institute research project",
    icon: <FaBrain />,
    description:
      "Built an end-to-end pipeline for rodent sleep-state analysis from hippocampal and prefrontal cortex LFP signals, including preprocessing, feature extraction, 1D-CNN classification, and clustering with HDBSCAN, DBSCAN, and UMAP.",
    tags: ["1D-CNN", "Signal Processing", "UMAP", "HDBSCAN", "Streamlit"],
  },
  {
    title: "Medical Research Assistant",
    context: "LLM-based QA system",
    icon: <FaRobot />,
    description:
      "Built a conversational assistant for medical question answering over open scientific corpora using dense embeddings, semantic search, and traceable RAG responses, with evaluation for factuality and hallucination risk.",
    tags: ["RAG", "Embeddings", "Ollama", "LLaMA", "Responsible AI"],
  },
  {
    title: "Speech Emotion Recognition",
    context: "RAVDESS dataset",
    icon: <FaHeartbeat />,
    description:
      "Created an audio emotion classification workflow using MFCCs, chroma features, mel spectrograms, augmentation, and model comparison across SVM, Random Forest, and neural networks.",
    tags: ["Audio ML", "MFCC", "SVM", "Random Forest", "F1-score"],
  },
];

export default function ResearchProjects() {
  return (
    <section className="mx-auto px-4 py-16">
      <h2 className="mb-10 text-3xl font-bold text-secondary sm:text-4xl">
        Research & Projects
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="border border-secondary/30 bg-base-200/70 p-5 transition hover:border-secondary/70"
          >
            <div className="mb-4 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-secondary/50 text-secondary">
                {project.icon}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
                  {project.context}
                </p>
                <h3 className="text-lg font-bold text-base-content">
                  {project.title}
                </h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-base-content/80">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-secondary/40 px-2.5 py-1 text-xs font-medium text-base-content/90"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
