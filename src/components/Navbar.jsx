// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { Menu, X, Send } from "lucide-react";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#skills", label: "Skills" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-base-950/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-white"
        >
          <span className="text-cyan-400">&lt;</span>
          José
          <span className="text-cyan-400">/&gt;</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://whatsa.me/5577981438544/?t=Ol%C3%A1,%20Jos%C3%A9!%20Preciso%20de%20ajuda%20com%20um%20problema."
            target="_blank"
            className="text-sm font-medium px-4 gap-3 py-2 flex flex-row rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-base-950 hover:opacity-90 transition-opacity"
          >
            <p>
              Fale comigo
              </p>
            <div>
            <Send/>
          </div>
          </a>
          
        </div>

        <button
          className="md:hidden text-zinc-300"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-base-950/95 backdrop-blur-md border-b border-white/5 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-zinc-300 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="text-sm font-medium px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-base-950 text-center"
          >
            Vamos falar
          </a>
        </div>
      )}
    </header>
  );
}
