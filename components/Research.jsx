"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    n: "01",
    title: "Self-supervised learning",
    body: "Learn useful representations from unlabelled medical data, so models need far fewer expert annotations.",
  },
  {
    n: "02",
    title: "Multimodal learning",
    body: "Bring imaging, clinical records, lab results and physiological signals into one shared representation of the patient.",
  },
  {
    n: "03",
    title: "Federated learning",
    body: "Train collaboratively across hospitals by sharing model updates only. Patient data never leaves the institution.",
  },
];

const modalities = ["Imaging", "Clinical records", "Lab results", "Physiological signals"];
const outcomes = ["Early detection", "Risk stratification"];

const reading = [
  {
    title: "A Simple Framework for Contrastive Learning of Visual Representations",
    short: "SimCLR",
    meta: "Chen et al., ICML 2020",
    href: "https://arxiv.org/abs/2002.05709",
  },
  {
    title: "Contrastive Learning of Medical Visual Representations from Paired Images and Text",
    short: "ConVIRT",
    meta: "Zhang et al., MLHC 2022",
    href: "https://arxiv.org/abs/2010.00747",
  },
  {
    title: "Communication-Efficient Learning of Deep Networks from Decentralized Data",
    short: "FedAvg",
    meta: "McMahan et al., AISTATS 2017",
    href: "https://arxiv.org/abs/1602.05629",
  },
];

const fade = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

function SectionTitle({ kicker, children }) {
  return (
    <div className="mb-10">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-secondary">{kicker}</p>
      <h2 className="text-3xl font-bold text-base-content sm:text-4xl">{children}</h2>
    </div>
  );
}

export default function Research() {
  return (
    <section id="research" className="mx-auto scroll-mt-28 px-4 py-16">
      <SectionTitle kicker="Doctoral research">What I work on</SectionTitle>

      <motion.div {...fade} className="mb-12 grid gap-8 md:grid-cols-5">
        <div className="md:col-span-3">
          <p className="text-lg leading-relaxed text-base-content/90">
            Hospitals hold a lot of data, but expert labels are scarce, the data comes in many
            different forms, and it cannot leave the hospital. My PhD asks how to build AI that
            works under all three constraints at once.
          </p>
        </div>
        <blockquote className="border-l-2 border-secondary pl-5 md:col-span-2">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-base-content/50">Thesis</p>
          <p className="text-sm italic leading-relaxed text-base-content/85">
            Federated Self-Supervised Multimodal Foundation Models for Label-Efficient Early
            Detection and Risk Stratification in Personalized Healthcare
          </p>
        </blockquote>
      </motion.div>

      {/* Pipeline: modalities -> model -> outcomes */}
      <motion.div
        {...fade}
        className="mb-12 grid items-center gap-6 border border-secondary/30 bg-base-200/60 p-6 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]"
      >
        <ul className="space-y-2">
          {modalities.map((m) => (
            <li key={m} className="border border-base-content/15 px-3 py-2 text-sm text-base-content/85">
              {m}
            </li>
          ))}
        </ul>
        <div className="hidden font-mono text-secondary md:block">──▶</div>
        <div className="relative border border-secondary p-5 text-center">
          <p className="font-semibold text-base-content">Multimodal foundation model</p>
          <p className="mt-1 text-xs text-base-content/60">self-supervised · few labels</p>
          <div className="mt-4 flex justify-center gap-2">
            {["Hospital A", "Hospital B", "Hospital C"].map((h) => (
              <span key={h} className="border border-dashed border-secondary/60 px-2 py-1 font-mono text-[10px] text-base-content/70">
                {h}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-base-content/50">federated: updates travel, patient data stays</p>
        </div>
        <div className="hidden font-mono text-secondary md:block">──▶</div>
        <ul className="space-y-2">
          {outcomes.map((o) => (
            <li key={o} className="bg-secondary/15 px-3 py-2 text-sm font-medium text-base-content">
              {o}
            </li>
          ))}
        </ul>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {pillars.map((p, i) => (
          <motion.article
            key={p.title}
            {...fade}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="border border-secondary/30 bg-base-200/60 p-5 transition hover:border-secondary/70"
          >
            <p className="mb-3 font-mono text-sm text-secondary">{p.n}</p>
            <h3 className="mb-2 text-lg font-bold text-base-content">{p.title}</h3>
            <p className="text-sm leading-relaxed text-base-content/80">{p.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Now() {
  return (
    <section id="now" className="mx-auto grid scroll-mt-28 gap-10 px-4 py-16 md:grid-cols-2">
      <div>
        <SectionTitle kicker="Now">Currently</SectionTitle>
        <ul className="space-y-4 text-base-content/85">
          <li className="border-l-2 border-secondary/50 pl-4">
            Mapping the state of the art in self-supervised, multimodal and federated healthcare AI
          </li>
          <li className="border-l-2 border-secondary/50 pl-4">
            Exploring candidate clinical use cases and open multimodal medical datasets
          </li>
          <li className="border-l-2 border-secondary/50 pl-4">
            Building a first federated, self-supervised baseline
          </li>
        </ul>
      </div>
      <div>
        <SectionTitle kicker="Reading list">Foundations</SectionTitle>
        <ol className="space-y-3">
          {reading.map((r) => (
            <li key={r.short}>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-base-content/10 p-4 transition hover:border-secondary/60"
              >
                <p className="font-mono text-xs text-secondary">{r.short}</p>
                <p className="mt-1 text-sm font-medium text-base-content group-hover:text-secondary">{r.title}</p>
                <p className="mt-1 text-xs text-base-content/55">{r.meta}</p>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Publications() {
  return (
    <section id="publications" className="mx-auto scroll-mt-28 px-4 py-16">
      <SectionTitle kicker="Output">Publications</SectionTitle>
      <p className="border border-dashed border-base-content/20 p-6 text-sm text-base-content/60">
        Nothing to list yet. Papers and talks from the PhD will appear here.
      </p>
    </section>
  );
}
