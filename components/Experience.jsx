"use client";

const experiences = [
  {
    title: "PhD Student in Artificial Intelligence - Université Euromed de Fès (UEMF)",
    date: "2026 - PRESENT - Fez, Morocco",
    description:
      "Doctoral research on federated, self-supervised, multimodal foundation models for label-efficient early detection and risk stratification in personalized healthcare.",
    skills: ["Self-Supervised Learning", "Multimodal Learning", "Federated Learning", "Medical AI"],
  },
  {
    title: "Deep Learning Research Intern - CIRAD, UMR AGAP Institut",
    date: "FEB 2026 - AUG 2026 - Montpellier, France",
    description:
      "Working on genomic prediction of oil palm yield from high-dimensional SNP marker data, with MLP and chromosome-aware Transformer models for cross-population genotype-to-phenotype regression.",
    skills: ["PyTorch", "Transformers", "Optuna", "SLURM", "Genomic Prediction"],
  },
  {
    title: "Student Researcher - Donders Institute for Brain, Cognition and Behaviour",
    date: "OCT 2025 - JAN 2026 - Nijmegen, Netherlands",
    description:
      "Built an ML pipeline for EEG/LFP sleep-state analysis, from preprocessing and artifact handling to 1D-CNN classification, clustering, and visualization prototypes.",
    skills: ["Signal Processing", "1D-CNN", "HDBSCAN", "UMAP", "Streamlit"],
  },
  {
    title: "Data & Impact Analyst (Volunteer) - Sopowerful Foundation",
    date: "JAN 2025 - JUL 2025 - Remote",
    description:
      "Built an Impact Tracker consolidating KPIs from 33 projects across health, education and water access, with automated dashboards for production monitoring and SDG alignment.",
    skills: ["Power BI", "Power Apps", "Excel", "KPI Design", "Data Modeling"],
  },
  {
    title: "Junior Consultant in Web & Mobile - Euromed Junior Enterprise",
    date: "NOV 2023 - NOV 2024 - Fez, Morocco",
    description:
      "Delivered client solutions and internal modules; led the company website revamp to support marketing and streamline updates.",
    skills: ["React", "Tailwind", "Node.js", "Client Communication", "Scrum"],
  },
  {
    title: "Software Engineer Intern - UEMF",
    date: "JUN 2024 - AUG 2024 - Fez, Morocco",
    description:
      "Developed CREM platform website; integrated RESTful APIs and MariaDB; ensured responsive UI and reliable data flows.",
    skills: ["Django", "React", "MariaDB", "REST APIs", "Responsive Design"],
  },
  {
    title: "BPM Developer - Triumph Group (Modis Maroc)",
    date: "APR 2023 - MAY 2023 - Fez, Morocco",
    description:
      "Automated purchase-request validation with BonitaSoft BPM, including process models, approvals and data inputs to improve traceability.",
    skills: ["BonitaSoft BPM", "SQL", "Workflow Design", "Process Modeling"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto scroll-mt-28 px-4 py-16">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-secondary">Background</p>
      <h2 className="mb-16 text-3xl font-bold text-base-content sm:text-4xl">Path so far</h2>

      <div className="relative flex flex-col border-l border-secondary/30 pl-6">
        {experiences.map((item, idx) => (
          <div key={item.title} className="relative pb-12 pl-8">
            <div className="absolute left-0 top-1.5">
              <div className="h-4 w-4 rounded-full bg-secondary ring-4 ring-base-100" />
            </div>
            {idx !== experiences.length - 1 && (
              <div className="absolute left-1.5 top-6 z-0 h-full w-0.5 bg-secondary/30" />
            )}

            <p className="mb-1 text-sm font-semibold text-base-content/60">
              {item.date}
            </p>
            <h3 className="mb-2 text-lg font-bold text-base-content sm:text-xl">
              {item.title}
            </h3>
            <p className="mb-3 text-sm leading-relaxed text-base-content/80">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-secondary/40 px-2.5 py-1 text-xs font-medium text-base-content/90"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
