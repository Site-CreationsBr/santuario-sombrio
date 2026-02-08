import { useState, useEffect, useRef } from "react";

const DISCORD_LINK = "https://discord.gg/A4Wq48Ahqm";

/* ───── Floating particles ───── */
function Particles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 12,
    size: 1 + Math.random() * 3,
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-blood-glow/40"
          style={{
            left: `${p.left}%`,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            animation: `particle-float ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ───── Blood drip decoration ───── */
function BloodDrips() {
  const drips = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: 5 + Math.random() * 90,
    height: 40 + Math.random() * 120,
    delay: Math.random() * 3,
  }));

  return (
    <div className="pointer-events-none absolute top-0 left-0 z-10 h-40 w-full overflow-hidden">
      {drips.map((d) => (
        <div
          key={d.id}
          className="absolute top-0 rounded-b-full"
          style={{
            left: `${d.left}%`,
            width: 2 + Math.random() * 3,
            height: d.height,
            background:
              "linear-gradient(180deg, #b91c1c 0%, #7f1d1d 60%, transparent 100%)",
            animation: `drip ${4 + Math.random() * 4}s ${d.delay}s ease-in infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ───── Animated reveal on scroll ───── */
function RevealOnScroll({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `all 0.8s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ───── Feature Card ───── */
function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  return (
    <RevealOnScroll delay={delay}>
      <div className="group relative overflow-hidden rounded-xl border border-dark-border bg-dark-card/80 p-6 backdrop-blur-sm transition-all duration-500 hover:border-blood/50 hover:shadow-[0_0_30px_rgba(185,28,28,0.15)]">
        <div className="absolute inset-0 bg-gradient-to-br from-blood/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative z-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blood/10 text-blood-light transition-colors group-hover:bg-blood/20">
            {icon}
          </div>
          <h3 className="font-cinzel mb-2 text-lg font-bold text-white">{title}</h3>
          <p className="font-crimson text-sm leading-relaxed text-gray-400">{description}</p>
        </div>
      </div>
    </RevealOnScroll>
  );
}

/* ───── Stat counter ───── */
function StatItem({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <RevealOnScroll delay={delay} className="text-center">
      <div className="blood-text font-cinzel text-4xl font-black md:text-5xl">{value}</div>
      <div className="font-crimson mt-1 text-sm tracking-widest text-gray-500 uppercase">{label}</div>
    </RevealOnScroll>
  );
}

/* ═════════════════════ MAIN APP ═════════════════════ */
export function App() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxStyle = (speed: number) => ({
    transform: `translateY(${scrollY * speed}px)`,
  });

  return (
    <div className="relative min-h-screen bg-dark text-white">
      {/* Background layers */}
      <div className="bg-noise pointer-events-none fixed inset-0 z-0" />
      <Particles />

      {/* Fog layers */}
      <div
        className="animate-fog pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 20% 60%, rgba(185,28,28,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="animate-fog-reverse pointer-events-none fixed inset-0 z-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 80% 30%, rgba(185,28,28,0.06) 0%, transparent 70%)",
        }}
      />

      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrollY > 50
            ? "border-b border-dark-border/50 bg-dark/90 shadow-lg shadow-black/30 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blood/30 bg-blood/10">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-blood-light" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" opacity="0" />
                <path d="M12 2 L14.5 8.5 L21 9.5 L16 14 L17.5 21 L12 17.5 L6.5 21 L8 14 L3 9.5 L9.5 8.5 Z" />
              </svg>
            </div>
            <span className="font-cinzel text-lg font-bold tracking-wider text-white">
              Santuário <span className="text-blood-light">Sombrio</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            <a href="#sobre" className="font-crimson text-sm tracking-wide text-gray-400 transition-colors hover:text-blood-light">Sobre</a>
            <a href="#recursos" className="font-crimson text-sm tracking-wide text-gray-400 transition-colors hover:text-blood-light">Recursos</a>
            <a href="#comunidade" className="font-crimson text-sm tracking-wide text-gray-400 transition-colors hover:text-blood-light">Comunidade</a>
            <a
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-pulse-glow rounded-lg bg-gradient-to-r from-blood to-blood-light px-5 py-2 font-cinzel text-sm font-bold tracking-wider text-white transition-all duration-300 hover:scale-105 hover:from-blood-light hover:to-blood"
            >
              ENTRAR
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-col gap-1.5 md:hidden">
            <span className={`h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`overflow-hidden border-t border-dark-border/50 bg-dark/95 backdrop-blur-xl transition-all duration-500 md:hidden ${menuOpen ? "max-h-64" : "max-h-0 border-t-0"}`}>
          <div className="flex flex-col gap-4 px-6 py-6">
            <a href="#sobre" onClick={() => setMenuOpen(false)} className="font-crimson text-gray-400 hover:text-blood-light">Sobre</a>
            <a href="#recursos" onClick={() => setMenuOpen(false)} className="font-crimson text-gray-400 hover:text-blood-light">Recursos</a>
            <a href="#comunidade" onClick={() => setMenuOpen(false)} className="font-crimson text-gray-400 hover:text-blood-light">Comunidade</a>
            <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-blood px-5 py-2 text-center font-cinzel text-sm font-bold text-white">ENTRAR</a>
          </div>
        </div>
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section className="vignette relative flex min-h-screen items-center justify-center overflow-hidden">
        <BloodDrips />

        {/* Pentagram background */}
        <div className="animate-pentagram pointer-events-none absolute opacity-[0.03]" style={parallaxStyle(-0.1)}>
          <svg viewBox="0 0 500 500" className="h-[700px] w-[700px]">
            <circle cx="250" cy="250" r="240" stroke="#b91c1c" strokeWidth="1" fill="none" />
            <circle cx="250" cy="250" r="200" stroke="#b91c1c" strokeWidth="0.5" fill="none" />
            <polygon
              points="250,30 295,185 460,185 325,280 370,435 250,340 130,435 175,280 40,185 205,185"
              stroke="#b91c1c"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </div>

        {/* Red gradient orbs */}
        <div
          className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(185,28,28,0.5) 0%, transparent 70%)", ...parallaxStyle(-0.2) }}
        />
        <div
          className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(185,28,28,0.4) 0%, transparent 70%)", ...parallaxStyle(-0.15) }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center" style={parallaxStyle(-0.3)}>
          {/* Emblem */}
          <div className="animate-float mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full border-2 border-blood/30 bg-dark-card/50 shadow-[0_0_50px_rgba(185,28,28,0.2)] backdrop-blur-sm">
            <svg viewBox="0 0 64 64" className="h-14 w-14 text-blood-light" fill="currentColor">
              <path d="M32 4C28 12 16 20 16 32c0 8.84 7.16 16 16 16s16-7.16 16-16C48 20 36 12 32 4z" opacity="0.9"/>
              <path d="M32 12c-2.5 5-9 10-9 18 0 5 4 9 9 9s9-4 9-9c0-8-6.5-13-9-18z" fill="#0a0a0a" opacity="0.6"/>
              <path d="M32 20c-1.5 3-5 6-5 11 0 2.76 2.24 5 5 5s5-2.24 5-5c0-5-3.5-8-5-11z" opacity="0.7"/>
            </svg>
          </div>

          <div className="mb-4 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-blood/50 md:w-32" />
            <span className="font-crimson text-xs tracking-[0.4em] text-blood/70 uppercase italic">Bem-vindo ao</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-blood/50 md:w-32" />
          </div>

          <h1 className="font-cinzel animate-flicker mb-6 text-5xl leading-tight font-black tracking-wider md:text-7xl lg:text-8xl">
            <span className="blood-text">Santuário</span>
            <br />
            <span className="text-white">Sombrio</span>
          </h1>

          <p className="font-crimson mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-400 italic md:text-xl">
            Um refúgio nas trevas para almas que buscam conexão, caos e comunidade.
            <br className="hidden md:block" />
            Atravesse o portal. Não há retorno.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-pulse-glow group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-blood to-blood-light px-8 py-4 font-cinzel text-lg font-bold tracking-widest text-white transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blood-light to-blood opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <svg className="relative z-10 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              <span className="relative z-10">ENTRAR NO SERVIDOR</span>
            </a>
            <a
              href="#sobre"
              className="group inline-flex items-center gap-2 rounded-xl border border-dark-border px-8 py-4 font-cinzel text-sm font-bold tracking-widest text-gray-400 transition-all duration-300 hover:border-blood/50 hover:text-blood-light"
            >
              EXPLORAR
              <svg className="h-4 w-4 transition-transform group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 flex animate-bounce flex-col items-center gap-2">
            <div className="h-8 w-5 rounded-full border border-blood/30">
              <div className="mx-auto mt-1.5 h-2 w-1 rounded-full bg-blood-light/60 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ ABOUT ══════════ */}
      <section id="sobre" className="relative py-32">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark via-dark-gray/30 to-dark" />
        <div className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-blood/30 to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <RevealOnScroll className="mb-16 text-center">
            <span className="font-crimson mb-3 block text-sm tracking-[0.3em] text-blood/70 uppercase">Descubra</span>
            <h2 className="font-cinzel text-4xl font-black tracking-wider text-white md:text-5xl">
              O que é o <span className="blood-text">Santuário</span>?
            </h2>
          </RevealOnScroll>

          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <RevealOnScroll delay={0.2}>
              <div className="space-y-6">
                <p className="font-crimson text-lg leading-relaxed text-gray-300">
                  O <strong className="text-blood-light">Santuário Sombrio</strong> não é apenas mais um servidor do Discord.
                  É um <em>refúgio</em> — um lugar onde as sombras abraçam aqueles que ousam entrar.
                </p>
                <p className="font-crimson text-lg leading-relaxed text-gray-400">
                  Aqui, você encontrará uma comunidade unida pela escuridão, pelo humor negro,
                  por conversas profundas e pela vontade de pertencer a algo maior. Sem julgamentos.
                  Sem máscaras. Apenas almas conectadas pelo caos.
                </p>
                <p className="font-crimson text-lg leading-relaxed text-gray-400">
                  As portas estão abertas. Mas uma vez que você entra...
                  <span className="text-blood-light font-bold"> você não vai querer sair.</span>
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.4}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-blood/10 to-transparent blur-2xl" />
                <div className="relative overflow-hidden rounded-2xl border border-dark-border bg-dark-card p-8">
                  {/* Fake Discord chat */}
                  <div className="mb-4 flex items-center gap-2 border-b border-dark-border pb-4">
                    <div className="h-3 w-3 rounded-full bg-blood/60" />
                    <span className="font-cinzel text-xs tracking-wider text-gray-500"># bate-papo-geral</span>
                  </div>
                  <div className="space-y-4">
                    <ChatMessage name="Sombra" color="text-blood-light" msg="Bem-vindos ao Santuário... 🩸" time="Agora" />
                    <ChatMessage name="Visitante" color="text-gray-400" msg="Esse lugar é incrível! Finalmente encontrei minha turma." time="Agora" />
                    <ChatMessage name="Guardião" color="text-red-400" msg="Aqui ninguém fica sozinho. A escuridão nos une. 🖤" time="Agora" />
                    <div className="flex items-center gap-2 rounded-lg bg-dark/50 px-3 py-2">
                      <div className="h-1 w-1 animate-pulse rounded-full bg-green-500" />
                      <span className="font-crimson text-xs text-gray-500 italic">Alguém está digitando...</span>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-blood/5 via-dark to-blood/5" />
        <div className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-blood/20 to-transparent" />
        <div className="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-blood/20 to-transparent" />
        <div className="relative z-10 mx-auto grid max-w-4xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          <StatItem value="24/7" label="Online" delay={0} />
          <StatItem value="∞" label="Diversão" delay={0.1} />
          <StatItem value="🔥" label="Eventos" delay={0.2} />
          <StatItem value="0" label="Julgamentos" delay={0.3} />
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section id="recursos" className="relative py-32">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark via-dark-gray/20 to-dark" />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <RevealOnScroll className="mb-16 text-center">
            <span className="font-crimson mb-3 block text-sm tracking-[0.3em] text-blood/70 uppercase">Recursos</span>
            <h2 className="font-cinzel text-4xl font-black tracking-wider text-white md:text-5xl">
              O que te <span className="blood-text">espera</span>
            </h2>
          </RevealOnScroll>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              delay={0}
              icon={
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              }
              title="Chats Ativos"
              description="Conversas que nunca param. De madrugadas filosóficas a memes sombrios, sempre tem alguém online."
            />
            <FeatureCard
              delay={0.1}
              icon={
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              }
              title="Calls de Voz"
              description="Junte-se às calls e conheça a voz por trás dos avatares. Risadas, debates e sessões de música."
            />
            <FeatureCard
              delay={0.2}
              icon={
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Memes & Humor"
              description="O lado sombrio do humor. Canais dedicados para os melhores memes, shitposts e momentos aleatórios."
            />
            <FeatureCard
              delay={0.3}
              icon={
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
              title="Eventos Especiais"
              description="Noites de jogos, movie nights, sorteios e eventos temáticos que fazem o servidor pulsar."
            />
            <FeatureCard
              delay={0.4}
              icon={
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
              title="Staff Ativa"
              description="Moderação presente e justa. Um ambiente seguro onde todos são respeitados, sem exceção."
            />
            <FeatureCard
              delay={0.5}
              icon={
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              }
              title="Comunidade Real"
              description="Não somos números. Cada membro importa. Amizades reais nascem aqui todos os dias."
            />
          </div>
        </div>
      </section>

      {/* ══════════ COMMUNITY / RULES ══════════ */}
      <section id="comunidade" className="relative py-32">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark via-dark-card/30 to-dark" />
        <div className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-blood/20 to-transparent" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <RevealOnScroll>
            <span className="font-crimson mb-3 block text-sm tracking-[0.3em] text-blood/70 uppercase">Comunidade</span>
            <h2 className="font-cinzel mb-6 text-4xl font-black tracking-wider text-white md:text-5xl">
              As <span className="blood-text">Leis</span> do Santuário
            </h2>
            <p className="font-crimson mx-auto mb-12 max-w-2xl text-lg text-gray-400 italic">
              Todo santuário tem seus princípios. Os nossos são simples, mas sagrados.
            </p>
          </RevealOnScroll>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { num: "I", rule: "Respeite todos os membros. Sem exceções." },
              { num: "II", rule: "Sem discriminação de qualquer tipo." },
              { num: "III", rule: "Mantenha a escuridão divertida, não tóxica." },
              { num: "IV", rule: "Conteúdo NSFW apenas nos canais apropriados." },
              { num: "V", rule: "Sem spam ou flood nos canais." },
              { num: "VI", rule: "A palavra da Staff é final." },
            ].map((item, i) => (
              <RevealOnScroll key={item.num} delay={i * 0.1}>
                <div className="group flex items-center gap-4 rounded-xl border border-dark-border bg-dark-card/50 p-5 text-left transition-all duration-300 hover:border-blood/30">
                  <span className="font-cinzel flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blood/10 text-sm font-bold text-blood-light transition-colors group-hover:bg-blood/20">
                    {item.num}
                  </span>
                  <span className="font-crimson text-gray-300">{item.rule}</span>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FINAL CTA ══════════ */}
      <section className="relative py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-blood/10 via-dark to-dark" />
          <div
            className="animate-fog pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 50% 60% at 50% 100%, rgba(185,28,28,0.15) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <RevealOnScroll>
            <div className="animate-float mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-blood/30 bg-blood/10">
              <svg className="h-10 w-10 text-blood-light" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
            </div>

            <h2 className="font-cinzel mb-6 text-4xl font-black tracking-wider md:text-6xl">
              <span className="text-white">Pronto para</span>
              <br />
              <span className="blood-text">Entrar?</span>
            </h2>

            <p className="font-crimson mx-auto mb-10 max-w-xl text-lg text-gray-400 italic">
              O Santuário Sombrio te espera. Clique abaixo e junte-se a nós na escuridão.
              Sua alma já pertence a este lugar.
            </p>

            <a
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-pulse-glow group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-blood to-blood-light px-10 py-5 font-cinzel text-xl font-black tracking-widest text-white transition-all duration-300 hover:scale-110"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blood-light to-blood opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <svg className="relative z-10 h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              <span className="relative z-10">ENTRAR AGORA</span>
            </a>
          </RevealOnScroll>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="relative border-t border-dark-border/50 bg-dark-card/30 py-10">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <div className="font-cinzel mb-2 text-sm font-bold tracking-widest text-gray-500">
            Santuário <span className="text-blood/60">Sombrio</span>
          </div>
          <p className="font-crimson text-xs text-gray-600 italic">
            © {new Date().getFullYear()} — Todos os direitos reservados às sombras.
          </p>
          <div className="mt-4 flex items-center justify-center gap-6">
            <a
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 transition-colors hover:text-blood-light"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
            </a>
          </div>

          {/* Créditos */}
          <div className="mt-8 border-t border-dark-border/30 pt-6">
            <div className="flex items-center justify-center gap-2 text-gray-500 transition-colors hover:text-blood-light">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              <span className="font-crimson text-sm tracking-wide">
                <span className="font-bold text-blood-light">pyreblox</span> — Criador do site
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── Helper: fake chat message ── */
function ChatMessage({ name, color, msg, time }: { name: string; color: string; msg: string; time: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-blood/40 to-dark-border" />
      <div>
        <div className="flex items-baseline gap-2">
          <span className={`font-cinzel text-xs font-bold ${color}`}>{name}</span>
          <span className="text-[10px] text-gray-600">{time}</span>
        </div>
        <p className="font-crimson text-sm text-gray-300">{msg}</p>
      </div>
    </div>
  );
}
