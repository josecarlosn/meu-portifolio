// src/components/Contact.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sent

  function handleSubmit(e) {
    e.preventDefault();
    // Substitua por integração real (ex: Formspree, EmailJS, API própria).
    setStatus("sent");
  }

  return (
    <section id="contato" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-sm text-cyan-400 mb-3">contato</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            Vamos resolver um problema juntos?
          </h2>
          <p className="mt-4 text-zinc-400 max-w-md leading-relaxed">
            Seja um dashboard que falta, um processo manual que consome horas
            ou uma aplicação que precisa existir — me conta o desafio.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-6 space-y-4"
        >
          <div>
            <label htmlFor="name" className="block text-sm text-zinc-400 mb-1.5">
              Nome
            </label>
            <input
              id="name"
              type="text"
              required
              className="w-full rounded-lg bg-base-950 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
              placeholder="Seu nome"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm text-zinc-400 mb-1.5">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full rounded-lg bg-base-950 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
              placeholder="seu@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm text-zinc-400 mb-1.5">
              Mensagem
            </label>
            <textarea
              id="message"
              required
              rows={4}
              className="w-full rounded-lg bg-base-950 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 resize-none"
              placeholder="Conta um pouco sobre o desafio..."
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 text-base-950 font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <Send size={16} />
            Enviar mensagem
          </button>
          {status === "sent" && (
            <p className="text-sm text-emerald-400 text-center">
              Mensagem enviada. Retorno em breve!
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
