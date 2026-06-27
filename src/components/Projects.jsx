// src/components/Projects.jsx
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/projects";
import ProjectFilters from "./ProjectFilters";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () =>
      active === "all" ? projects : projects.filter((p) => p.category === active),
    [active]
  );

  return (
    <section id="projetos" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="font-mono text-sm text-cyan-400 mb-3">portfólio</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Meus Projetos
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl">
          Coletânea de projetos de dados e desenvolvimento web.
        </p>
      </motion.div>

      <div className="mb-10">
        <ProjectFilters active={active} onChange={setActive} />
      </div>

      <motion.div
        layout
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setSelected}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}