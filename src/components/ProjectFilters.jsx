// src/components/ProjectFilters.jsx
import { categories } from "../data/projects";
import { ChartColumnBig, CodeXml } from "lucide-react";

export default function ProjectFilters({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-3" role="group" aria-label="Filtrar projetos por categoria">
      {categories.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            onClick={() => onChange(c.id)}
            aria-pressed={isActive}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
              isActive
                ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-base-950 border-transparent"
                : "border-white/15 text-zinc-300 hover:border-white/30 hover:bg-white/5"
            }`}
          >

            {c.label}
          </button>
        );
      })}
    </div>
  );
}
