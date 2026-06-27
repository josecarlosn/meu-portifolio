// src/components/NodeNetwork.jsx
// Elemento de assinatura visual: rede de nós conectados, representando
// dados fluindo entre os 3 pilares (Dados, Web, Automação).
import { useEffect, useRef } from "react";

export default function NodeNetwork({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height, nodes, animationId;
    let mouse = { x: -9999, y: -9999 };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Lê as cores e parâmetros direto das variáveis CSS (src/theme.css),
    // então qualquer mudança no painel de tema reflete aqui também.
    const styles = getComputedStyle(document.documentElement);
    const readVar = (name, fallback) => {
      const value = styles.getPropertyValue(name).trim();
      return value || fallback;
    };

    const colors = [
      readVar("--node-color-1", "#22d3ee"),
      readVar("--node-color-2", "#a78bfa"),
      readVar("--node-color-3", "#e4e4e7"),
    ];
    const lineOpacity = parseFloat(readVar("--node-line-opacity", "0.12"));
    const maxNodes = parseInt(readVar("--node-count-max", "60"), 10);
    const connectDistance = parseFloat(
      readVar("--node-connect-distance", "130")
    );
    // Cor base usada nas linhas de conexão (extrai r,g,b da cor 1 via canvas)
    const lineColorBase = (() => {
      const probe = document.createElement("span");
      probe.style.color = colors[0];
      document.body.appendChild(probe);
      const rgb = getComputedStyle(probe).color;
      document.body.removeChild(probe);
      const match = rgb.match(/\d+/g);
      return match ? match.slice(0, 3).join(", ") : "34, 211, 238";
    })();

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    function initNodes() {
      const count = Math.min(
        maxNodes,
        Math.floor((width * height) / 18000)
      );
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          n.x -= dx * 0.004;
          n.y -= dy * 0.004;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < connectDistance) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineColorBase}, ${
              lineOpacity * (1 - dist / connectDistance)
            })`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animationId = requestAnimationFrame(step);
    }

    function handleMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }
    function handleMouseLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    resize();
    initNodes();
    window.addEventListener("resize", () => {
      resize();
      initNodes();
    });
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    if (!prefersReducedMotion) {
      step();
    } else {
      // Desenha um único frame estático para quem prefere menos movimento.
      initNodes();
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
      }
    }

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
