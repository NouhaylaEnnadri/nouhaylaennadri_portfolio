"use client";

import { Experience, Footer, Home_PostWidget, ResearchProjects, Skills } from "@/components";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaEnvelope, FaFilePdf, FaGithub, FaLinkedin } from "react-icons/fa";

export default function AboutTerminal() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Nouhayla En-nadri";
  const [index, setIndex] = useState(0);

  const socials = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nouhayla-en-nadri-845778231/", icon: <FaLinkedin /> },
    { label: "GitHub", href: "https://github.com/NouhaylaEnnadri", icon: <FaGithub /> },
    { label: "Email", href: "mailto:nouhaylaennadri@gmail.com", icon: <FaEnvelope /> },
    { label: "Resume", href: "/EN-NADRI_NOUHAYLA_resume.pdf", icon: <FaFilePdf /> },
  ];

  const highlights = [
    "Deep learning for genomic prediction",
    "EEG/LFP sleep-state analysis",
    "RAG and responsible medical AI",
  ];

  useEffect(() => {
    const t = setTimeout(() => {
      setDisplayText(fullText.slice(0, index));
      if (index < fullText.length) setIndex(index + 1);
    }, 120);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-base-100 via-transparent to-base-300 text-base-content">
      <main className="px-4 py-12 sm:px-6 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-auto"
          >
            <h1 className="mb-6 font-mono text-3xl font-bold sm:text-4xl md:text-5xl">
              <span className="text-secondary">&gt; </span>
              <span className="bg-gradient-to-r bg-clip-text text-secondary">{displayText}</span>
              <span className="animate-pulse text-secondary">|</span>
            </h1>

            <div className="flex flex-col md:flex-row md:items-stretch md:gap-4">
              <div className="order-2 mt-3 flex gap-3 md:order-1 md:mt-0 md:flex-col md:self-stretch">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex items-center justify-center rounded-lg border border-secondary/40 p-2 text-secondary transition hover:bg-secondary/10 hover:shadow"
                    title={s.label}
                  >
                    <span className="text-lg">{s.icon}</span>
                  </a>
                ))}
              </div>

              <motion.div
                whileHover={{ scale: 1.015 }}
                className="order-1 overflow-hidden rounded-md border border-white/10 bg-gray-800 font-mono text-sm text-white shadow-xl transition-transform duration-300 md:order-2 md:max-w-xl"
              >
                <div className="flex gap-1 bg-gray-700 p-2">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500" />
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="space-y-3 p-4 leading-relaxed">
                  <p>
                    <span className="text-blue-400">&gt; Nouhayla.about</span>{" "}
                    <span className="text-teal-400">Big Data & AI Engineer - Deep Learning for Biological Data</span>
                  </p>
                  <p>
                    <span className="text-blue-400">&gt; Nouhayla.location</span>{" "}
                    <span className="text-yellow-300">Montpellier, France</span>
                  </p>
                  <p>
                    <span className="text-blue-400">&gt; status</span>{" "}
                    <span className="text-green-400">Building reproducible ML systems for high-dimensional biological data</span>
                  </p>
                  <p>
                    <span className="text-blue-400">&gt; currentFocus</span>{" "}
                    <span className="text-pink-400">Genomics, neural signals, RAG, and explainable evaluation</span>
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3 md:max-w-xl">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="border border-secondary/30 bg-base-200/70 px-3 py-2 text-xs font-medium text-base-content/90"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="hidden md:block">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }}>
              <Image
                src="/about-me.png"
                alt="Nouhayla pixel portrait"
                width={320}
                height={320}
                className="rounded-xl"
                priority
              />
            </motion.div>
          </div>
        </div>
      </main>

      <hr className="mx-4 border-t border-white/10 sm:mx-6 lg:mx-12" />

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

      <hr className="mx-4 border-t border-white/10 sm:mx-6 lg:mx-12" />

      <section className="px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <ResearchProjects />
        </div>
      </section>

      <hr className="mx-4 border-t border-white/10 sm:mx-6 lg:mx-12" />

      <section className="px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Skills />
        </div>
      </section>

      <hr className="mx-4 border-t border-white/10 sm:mx-6 lg:mx-12" />

      <section className="px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <Experience />
        </div>
      </section>

      <footer className="mt-auto">
        <Footer />
      </footer>
    </div>
  );
}
