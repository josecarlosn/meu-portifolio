// src/components/Hero.jsx
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import NodeNetwork from "./NodeNetwork";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-grid-pattern bg-[size:48px_48px]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-base-950 via-base-950/95 to-base-950" />
      <NodeNetwork className="absolute inset-0 w-full h-full opacity-70" />

      <div className="relative max-w-6xl mx-auto px-6 py-24 w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm text-cyan-400 mb-6 tracking-wide"
        >
          desenvolvimento → automação → dados
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight text-white max-w-3xl"
        >
          Construindo{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            tecnologias que resolvem problemas reais
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg text-zinc-400 max-w-xl"
        >
          Do back-end aos dados, passo por onde for preciso para entregar
          soluções que funcionam de ponta a ponta.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-base-950 font-medium hover:opacity-90 transition-opacity"
          >
            Ver projetos
            <ArrowRight size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/jos%C3%A9-carlos-b15295252/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-zinc-200 font-medium hover:bg-white/5 transition-colors"
          >
            <FileText size={18} />
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
