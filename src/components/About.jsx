// src/components/About.jsx
import { motion } from "framer-motion";
import { pillars } from "../data/projects";
import { ChartColumnBig, CodeXml } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mb-16"
      >
        <p className="font-mono text-sm text-cyan-400 mb-3">sobre mim</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Alinhando engenharia de software com os objetivos do negócio...
        </h2>
        <p className="mt-4 text-zinc-400 leading-relaxed">
          Engenharia de Dados/BI & Desenvolvimento Web — escolhendo a ferramenta certa para cada
          problema.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-6">
        {pillars.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-6 hover:border-transparent transition-colors"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-violet-500/0 group-hover:from-cyan-500/10 group-hover:to-violet-500/10 transition-all duration-300 pointer-events-none" />
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-cyan-400/30 transition-colors pointer-events-none" />
            <span className="text-3xl">{p.id == "data" ? <ChartColumnBig /> : <CodeXml/>} </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-white">
              {p.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              {p.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
