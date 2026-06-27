// src/components/ProjectCover.jsx
// Placeholder visual estilizado por categoria, até você ter mockups reais.
// Basta substituir por <img src="..." /> quando tiver as imagens.
import { Database, Code2, Workflow } from "lucide-react";

const coverStyles = {
  data: {
    icon: Database,
    gradient: "from-cyan-500/20 via-base-900 to-base-900",
    iconColor: "text-cyan-400",
  },
  web: {
    icon: Code2,
    gradient: "from-violet-500/20 via-base-900 to-base-900",
    iconColor: "text-violet-400",
  },
  automation: {
    icon: Workflow,
    gradient: "from-emerald-500/20 via-base-900 to-base-900",
    iconColor: "text-emerald-400",
  },
};

export default function ProjectCover({ category }) {
  const style = coverStyles[category] || coverStyles.data;
  const Icon = style.icon;

  return (
    <div
      className={`relative h-40 rounded-xl bg-gradient-to-br ${style.gradient} flex items-center justify-center overflow-hidden bg-grid-pattern bg-[size:24px_24px]`}
    >
      <Icon className={`${style.iconColor} opacity-80`} size={40} strokeWidth={1.5} />
    </div>
  );
}
