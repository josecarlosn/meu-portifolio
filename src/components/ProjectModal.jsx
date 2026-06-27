// src/components/ProjectModal.jsx
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Target, Wrench, TrendingUp} from "lucide-react";
import {GithubIcon } from "./BrandIcons"
import ProjectCover from "./ProjectCover";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            className="absolute inset-0 bg-base-950/80 backdrop-blur-sm cursor-pointer"
            onClick={onClose}
            aria-label="Fechar overlay"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/10 bg-base-900 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Fechar modal"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-base-950/60 text-zinc-300 hover:text-white hover:bg-base-950 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <X size={20} />
            </button>

            <div className="p-6 sm:p-8">
              {/* O ProjectCover deve estar definido em outro arquivo no seu projeto */}
              <ProjectCover category={project.category} />

              <h2
                id="modal-title"
                className="mt-6 font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight"
              >
                {project.title}
              </h2>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-2 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Seção S.T.A.R. */}
              <div className="mt-8 space-y-6">
                <StarBlock
                  icon={Target}
                  iconColor="text-cyan-400"
                  label="O Problema"
                  sublabel="Situação"
                  text={project.situation}
                />
                <StarBlock
                  icon={Wrench}
                  iconColor="text-violet-400"
                  label="A Solução"
                  sublabel="Ação"
                  text={project.action}
                />
                <StarBlock
                  icon={TrendingUp}
                  iconColor="text-emerald-400"
                  label="O Impacto"
                  sublabel="Resultado"
                  text={project.result}
                />
              </div>

              {/* Botões de Ação (Demo e Repo) */}
              {(project.demoUrl || project.repoUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-base-950 font-medium text-sm hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-400 focus:ring-offset-base-900"
                    >
                      <ExternalLink size={16} />
                      Ver Live Demo
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-zinc-200 font-medium text-sm hover:bg-white/5 hover:border-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-400 focus:ring-offset-base-900"
                    >
                      {/* Substituí o BrandIcons pelo ícone nativo do Lucide para simplificar, mas você pode voltar para o <GithubIcon /> se preferir */}
                      <GithubIcon size={16} />
                      Ver Código / Documentação
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function StarBlock({ icon: Icon, iconColor, label, sublabel, text }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0">
        <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
          <Icon className={iconColor} size={18} />
        </div>
      </div>
      <div>
        <p className="text-xs font-mono text-zinc-500 uppercase tracking-wide">
          {sublabel}
        </p>
        <h4 className="font-display text-base font-semibold text-white mt-0.5">
          {label}
        </h4>
        <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed whitespace-pre-wrap">
          {text}
        </p>
      </div>
    </div>
  );
}