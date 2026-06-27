// src/components/Footer.jsx
import { Mail, MessageCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { socials } from "../data/projects";

const links = [
  { href: socials.github, icon: GithubIcon, label: "GitHub" },
  { href: socials.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
  { href: `mailto:${socials.email}`, icon: Mail, label: "E-mail" },
  { href: socials.whatsapp, icon: MessageCircle, label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-display text-sm text-zinc-500">
          <span className="text-cyan-400">&lt;</span>
          dev
          <span className="text-cyan-400">/&gt;</span>
          <span className="ml-2">
            &copy; {new Date().getFullYear()} — feito com dados, café e React.
          </span>
        </p>

        <div className="flex items-center gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              className="p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-cyan-400/40 transition-colors"
            >
              <l.icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
