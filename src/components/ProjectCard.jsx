// src/components/ProjectCard.jsx
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

export default function ProjectCard({ project, onOpen }) {
  function handleLinkClick(e) {
    e.stopPropagation();
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.35 }}
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen(project);
      }}
      className="group text-left rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-5 relative overflow-hidden hover:border-transparent transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-cyan-400/30 transition-colors pointer-events-none" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-violet-500/0 group-hover:from-cyan-500/5 group-hover:to-violet-500/5 transition-all duration-300 pointer-events-none" />

      <div className="h-40 rounded-xl overflow-hidden bg-base-900 border border-white/5">
        <img
          src={project.cover}
          alt={`Capa do projeto ${project.title}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      
      <h3 className="mt-4 font-display text-lg font-semibold text-white">
        {project.title}
      </h3>

      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
        {project.impactPhrase}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs px-2 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/10"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-medium text-cyan-400 group-hover:translate-x-1 transition-transform">
          Ver detalhes →
        </span>

        <div className="flex items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              aria-label="Ver repositório no GitHub"
              title="Ver repositório"
              className="p-2 rounded-full border border-white/10 text-zinc-300 hover:text-white hover:border-cyan-400/40 transition-colors"
            >
              <GithubIcon size={15} />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              aria-label="Ver demo ao vivo"
              title="Ver demo"
              className="p-2 rounded-full border border-white/10 text-zinc-300 hover:text-white hover:border-cyan-400/40 transition-colors"
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}