"use client";

import { Experience, Footer, Home_PostWidget, Now, Publications, Research, Skills } from "@/components";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const socials = [
  { label: "Email", href: "mailto:nouhaylaennadri@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nouhayla-en-nadri-845778231/" },
  { label: "GitHub", href: "https://github.com/NouhaylaEnnadri" },
  { label: "CV", href: "/EN-NADRI_NOUHAYLA_resume.pdf" },
];

const keywords = ["Self-supervised learning", "Multimodal learning", "Federated learning", "Healthcare AI"];

function Divider() {
  return <hr className="mx-4 border-t border-base-content/10 sm:mx-6 lg:mx-12" />;
}

function Section({ children }) {
  return (
    <section className="px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export default function Home() {
  const fullText = "Nouhayla En-nadri";
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      setDisplayText(fullText.slice(0, index));
      if (index < fullText.length) setIndex(index + 1);
    }, 110);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-base-100 via-transparent to-base-300 text-base-content">
      <main className="px-4 py-16 sm:px-6 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-12 md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full md:max-w-2xl"
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-secondary">
              PhD student in Artificial Intelligence
            </p>
            <h1 className="mb-6 font-mono text-3xl font-bold sm:text-4xl md:text-5xl">
              <span className="text-secondary">&gt; </span>
              <span className="text-base-content">{displayText}</span>
              <span className="animate-pulse text-secondary">|</span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-base-content/85">
              I research how AI can learn from medical data that is{" "}
              <span className="text-secondary">scarce in labels</span>,{" "}
              <span className="text-secondary">spread across many modalities</span>, and{" "}
              <span className="text-secondary">locked inside hospitals</span> for privacy, so that
              disease can be detected earlier and patient risk estimated more personally.
            </p>

            <motion.div
              whileHover={{ scale: 1.01 }}
              className="overflow-hidden rounded-md border border-white/10 bg-gray-800 font-mono text-sm text-white shadow-xl"
            >
              <div className="flex gap-1 bg-gray-700 p-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-2 p-4 leading-relaxed">
                <p>
                  <span className="text-blue-400">&gt; role</span>{" "}
                  <span className="text-teal-300">PhD student, Year 1</span>
                </p>
                <p>
                  <span className="text-blue-400">&gt; lab</span>{" "}
                  <span className="text-yellow-300">Université Euromed de Fès (UEMF), Morocco</span>
                </p>
                <p>
                  <span className="text-blue-400">&gt; thesis</span>{" "}
                  <span className="text-green-300">Federated self-supervised multimodal foundation models for healthcare</span>
                </p>
                <p>
                  <span className="text-blue-400">&gt; now</span>{" "}
                  <span className="text-pink-300">Reviewing the state of the art</span>
                </p>
              </div>
            </motion.div>

            <div className="mt-6 flex flex-wrap gap-2">
              {keywords.map((k) => (
                <span key={k} className="border border-secondary/40 px-3 py-1 text-xs font-medium text-base-content/85">
                  {k}
                </span>
              ))}
            </div>

            <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="text-base-content/70 underline decoration-secondary/50 underline-offset-4 transition hover:text-secondary"
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </motion.div>

          <div className="hidden md:block">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }}>
              <Image
                src="/about-me.png"
                alt="Nouhayla pixel portrait"
                width={300}
                height={300}
                className="rounded-xl"
                priority
              />
            </motion.div>
          </div>
        </div>
      </main>

      <Divider />
      <Section>
        <Research />
      </Section>

      <Divider />
      <Section>
        <Now />
      </Section>

      <Divider />
      <Section>
        <Publications />
      </Section>

      <Divider />
      <section className="px-4 py-12 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Home_PostWidget />
          <div className="mt-4">
            <Link href="/posts" className="font-medium text-secondary hover:underline">
              View all posts
            </Link>
          </div>
        </div>
      </section>

      <Divider />
      <Section>
        <Skills />
      </Section>

      <Divider />
      <Section>
        <Experience />
      </Section>

      <footer className="mt-auto">
        <Footer />
      </footer>
    </div>
  );
}
