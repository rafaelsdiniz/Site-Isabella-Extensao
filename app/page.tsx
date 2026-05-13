import Image from "next/image";
import { Counter } from "@/components/counter";
import { Navbar } from "@/components/navbar";

function ChairIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 96"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 4 V52" />
      <path d="M50 4 V52" />
      <path d="M14 18 H50" />
      <path d="M14 28 H50" />
      <path d="M14 38 H50" />
      <path d="M8 52 H56" />
      <path d="M16 52 V92" />
      <path d="M48 52 V92" />
    </svg>
  );
}

const stats = [
  {
    value: 1467,
    label: "feminicídios em 2023",
    sub: "recorde histórico no Brasil",
  },
  {
    value: 6,
    suffix: "h",
    label: "entre um feminicídio e outro",
    sub: "uma mulher morta a cada poucas horas",
  },
  {
    value: 8,
    suffix: " em 10",
    label: "cometidos por parceiro ou ex",
    sub: "a violência mora dentro de casa",
  },
  {
    value: 64.5,
    decimals: 1,
    suffix: "%",
    label: "das vítimas eram mulheres negras",
    sub: "o feminicídio tem cor",
  },
] as const;

export default function Home() {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-60 left-1/2 -z-10 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[60vh] -right-40 -z-10 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl"
      />

      <Navbar />

      <main className="flex flex-col">
        {/* HERO */}
        <section
          id="hero"
          className="relative isolate flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-24 text-center md:pt-32 md:pb-32"
        >
          {/* background image */}
          <Image
            src="/hero.png"
            alt="Sala de aula escura com cadeiras vazias e uma cadeira vermelha em destaque"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-center"
          />
          {/* dark overlays for legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/85 via-background/55 to-background"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-background/80 via-transparent to-background/80"
          />
          {/* candle glow synced with the red chair in the photo */}
          <div
            aria-hidden="true"
            className="candle-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl"
          />

          <div className="mb-8 flex flex-col items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-10 bg-accent-strong"
            />
            <p className="font-serif text-lg italic text-foreground/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] md:text-xl">
              uma intervenção do curso de Psicologia
            </p>
          </div>

          <h1 className="font-serif text-balance text-6xl font-light leading-[1] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] md:text-8xl">
            Onde elas{" "}
            <em className="font-serif italic text-accent-strong">deveriam</em>{" "}
            estar?
          </h1>

          <p className="mt-8 max-w-2xl text-balance text-lg text-foreground/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] md:text-xl">
            Uma cadeira vazia representa sonhos interrompidos pela violência
            contra a mulher.
          </p>

          <p className="mt-8 max-w-3xl text-balance text-base leading-relaxed text-foreground/80 md:text-lg">
            No Brasil, milhares de mulheres têm suas histórias interrompidas
            todos os anos. Muitas eram estudantes, profissionais, mães, amigas
            e sonhadoras. Esta intervenção extensionista do curso de
            Psicologia busca conscientizar, informar e incentivar a denúncia,
            transformando silêncio em prevenção e acolhimento.
          </p>

          <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href="#ajuda"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:bg-accent-strong"
            >
              Preciso de ajuda
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#ciclo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-background/40 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition hover:border-accent/60 hover:text-accent-strong"
            >
              Saiba identificar os sinais
            </a>
          </div>

          {/* fade to next section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-background"
          />
        </section>

        {/* SOBRE */}
        <section
          id="sobre"
          className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32"
        >
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
            <div className="reveal">
              <p className="text-xs font-semibold tracking-widest uppercase text-accent">
                Sobre a intervenção
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
                Cadeiras que falam pelas que foram{" "}
                <em className="italic text-accent-strong">silenciadas.</em>
              </h2>
            </div>
            <div className="reveal space-y-6 text-lg leading-relaxed text-foreground/85">
              <p>
                A ação extensionista <strong>“Vagas Vazias”</strong> nasce com
                o propósito de sensibilizar a comunidade acadêmica e a
                sociedade sobre os impactos da violência contra a mulher e do
                feminicídio.
              </p>
              <p>
                Por meio de uma intervenção simbólica, representada por
                cadeiras vazias, o projeto convida as pessoas à reflexão:
                quantas mulheres deixaram de ocupar seus espaços por causa da
                violência?
              </p>
              <p>
                A iniciativa promove informação, conscientização e divulgação
                de canais de apoio e denúncia, reforçando que a violência pode
                ser identificada antes que alcance níveis extremos.
              </p>
            </div>
          </div>
        </section>

        {/* DADOS */}
        <section
          id="dados"
          className="relative isolate overflow-hidden border-y border-border/60"
        >
          {/* background image + overlays */}
          <Image
            src="/dados.webp"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover object-center opacity-40 grayscale"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/80 to-background"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/55 to-background/95"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-accent/[0.04]"
          />

          <div className="relative mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
            <div className="reveal max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-accent">
                Dados que precisam ser vistos
              </p>
              <h2 className="mt-4 font-serif text-balance text-4xl font-light leading-[1.05] tracking-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)] md:text-6xl">
                Cada número é uma{" "}
                <em className="italic text-accent-strong">história</em>{" "}
                interrompida.
              </h2>
            </div>

            <div className="mt-16 grid gap-y-14 gap-x-8 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-border/60">
              {stats.map((s, i) => (
                <div key={i} className="reveal md:px-6 first:md:pl-0">
                  <div className="font-serif text-6xl font-light leading-none tracking-tight text-accent-strong drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)] md:text-7xl">
                    <Counter
                      to={s.value}
                      decimals={"decimals" in s ? s.decimals : 0}
                    />
                    {"suffix" in s && s.suffix ? (
                      <span className="text-foreground">{s.suffix}</span>
                    ) : null}
                  </div>
                  <p className="mt-5 text-base font-medium text-foreground">
                    {s.label}
                  </p>
                  <p className="mt-1 text-sm text-muted">{s.sub}</p>
                </div>
              ))}
            </div>

            <p className="mt-12 text-xs tracking-widest uppercase text-muted/70">
              Fonte: Anuário Brasileiro de Segurança Pública (FBSP), 2024
            </p>
          </div>
        </section>

        {/* CICLO DA VIOLÊNCIA */}
        <section id="ciclo" className="relative">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
            <div className="reveal max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-accent">
                O ciclo da violência
              </p>
              <h2 className="mt-4 font-serif text-balance text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
                A violência raramente começa com{" "}
                <em className="italic text-accent-strong">agressão física.</em>
              </h2>
              <p className="mt-6 text-lg text-muted">
                Na maioria dos casos, a violência acontece em ciclos.
                Reconhecer os sinais é o primeiro passo para buscar ajuda.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Aumento da tensão",
                  body:
                    "Insultos, ciúmes excessivos, controle sobre roupas, amizades, redes sociais e celular.",
                },
                {
                  step: "02",
                  title: "Ato de violência",
                  body:
                    "Explosões verbais, agressões físicas, ameaças ou violência sexual.",
                },
                {
                  step: "03",
                  title: "Lua de mel",
                  body:
                    "O agressor pede desculpas, promete mudar e demonstra arrependimento.",
                },
              ].map((card) => (
                <article
                  key={card.step}
                  className="reveal group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-8 transition hover:border-accent/50 hover:bg-surface"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-6 -top-6 font-serif text-8xl font-light italic text-border/40 transition group-hover:text-accent/30"
                  >
                    {card.step}
                  </div>
                  <h3 className="relative text-xl font-semibold tracking-tight">
                    {card.title}
                  </h3>
                  <p className="relative mt-4 text-base leading-relaxed text-muted">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="reveal mt-10 flex items-start gap-4 rounded-2xl border border-accent/40 bg-accent/[0.08] p-6 md:p-8">
              <span
                aria-hidden="true"
                className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-accent-strong animate-[pulse-soft_2.4s_ease-in-out_infinite]"
              />
              <p className="text-base font-medium text-foreground md:text-lg">
                O ciclo tende a se repetir, geralmente com maior intensidade.
              </p>
            </div>
          </div>
        </section>

        {/* CANAIS DE AJUDA */}
        <section
          id="ajuda"
          className="relative isolate overflow-hidden border-y border-border/60"
        >
          {/* background image + overlays */}
          <Image
            src="/apoio.png"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/70 to-background"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-background/90 via-background/40 to-background/90"
          />

          <div className="relative mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
            <div className="reveal max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-accent">
                Você não está sozinha
              </p>
              <h2 className="mt-4 font-serif text-balance text-4xl font-light leading-[1.05] tracking-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)] md:text-6xl">
                Existem canais de{" "}
                <em className="italic text-accent-strong">
                  apoio e denúncia.
                </em>
              </h2>
              <p className="mt-6 max-w-xl text-lg text-muted">
                Buscar ajuda é um ato de coragem. Há mãos prontas para receber
                sua história e te acompanhar no caminho.
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {[
                {
                  tag: "Central de atendimento",
                  number: "180",
                  title: "Ligue 180",
                  body:
                    "Central de Atendimento à Mulher. Atendimento gratuito, anônimo e disponível 24 horas.",
                  href: "tel:180",
                },
                {
                  tag: "Emergência",
                  number: "190",
                  title: "Polícia Militar",
                  body:
                    "Acione a Polícia Militar em situações de risco imediato.",
                  href: "tel:190",
                },
                {
                  tag: "Apoio local",
                  number: "153 · 193",
                  title: "Guarda Metropolitana",
                  body:
                    "Apoio em situações emergenciais conforme disponibilidade local.",
                  href: "tel:153",
                },
              ].map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  className="reveal group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background/60 p-8 transition hover:border-accent/60 hover:bg-background"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-muted">
                      {card.tag}
                    </p>
                    <div className="mt-5 font-serif text-6xl font-light leading-none tracking-tighter text-accent-strong md:text-7xl">
                      {card.number}
                    </div>
                    <h3 className="mt-6 text-lg font-semibold">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {card.body}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-accent-strong opacity-0 transition group-hover:opacity-100">
                    Ligar agora <span aria-hidden="true">→</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* APOIO REGIONAL */}
        <section id="regional" className="relative">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
            <div className="reveal max-w-3xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-accent">
                Apoio em Palmas/TO
              </p>
              <h2 className="mt-4 font-serif text-balance text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
                Locais de apoio na{" "}
                <em className="italic text-accent-strong">região.</em>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "DEAM",
                  subtitle:
                    "Delegacia Especializada de Atendimento à Mulher",
                  body:
                    "Registro de boletim de ocorrência e solicitação de medidas protetivas.",
                  info: null,
                },
                {
                  title: "Casa da Mulher Brasileira",
                  subtitle: "Atendimento integral",
                  body:
                    "Atendimento e acolhimento especializado às vítimas.",
                  info: {
                    label: "Telefone",
                    value: "(63) 3212-7399",
                    href: "tel:+556332127399",
                  },
                },
                {
                  title: "CRAS · CREAS",
                  subtitle: "Rede socioassistencial",
                  body:
                    "Acompanhamento psicossocial e suporte às famílias.",
                  info: null,
                },
              ].map((card) => (
                <article
                  key={card.title}
                  className="reveal rounded-2xl border border-border bg-surface/60 p-8 transition hover:border-accent/50"
                >
                  <h3 className="text-xl font-semibold tracking-tight">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-accent-strong">
                    {card.subtitle}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-muted">
                    {card.body}
                  </p>
                  {card.info ? (
                    <a
                      href={card.info.href}
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-medium transition hover:border-accent/60 hover:text-accent-strong"
                    >
                      <span className="text-muted">{card.info.label}:</span>
                      <span className="font-semibold">
                        {card.info.value}
                      </span>
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* IMPACTO VISUAL */}
        <section className="relative overflow-hidden border-t border-border/60">
          <div
            aria-hidden="true"
            className="candle-glow shadow-floor pointer-events-none absolute left-1/2 bottom-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex items-end justify-center gap-2 text-border/30 md:gap-4"
          >
            <ChairIcon className="h-40 w-24 md:h-64 md:w-40" />
            <ChairIcon className="h-56 w-32 text-accent/15 md:h-80 md:w-48" />
            <ChairIcon className="h-40 w-24 md:h-64 md:w-40" />
            <ChairIcon className="h-48 w-28 md:h-72 md:w-44" />
            <ChairIcon className="h-40 w-24 text-accent/10 md:h-64 md:w-40" />
          </div>

          <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-32 text-center md:py-48">
            <p className="reveal font-serif text-balance text-4xl font-light leading-[1.05] tracking-tight md:text-7xl">
              Cada cadeira vazia representa uma{" "}
              <em className="italic text-accent-strong">história</em> que não
              deveria ter sido interrompida.
            </p>
            <p className="reveal mt-10 text-lg text-muted md:text-xl">
              Informar, acolher e denunciar também salva vidas.
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border/60 bg-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
            <div>
              <p className="font-semibold text-foreground">
                Projeto Extensionista — Curso de Psicologia
              </p>
              <p className="text-muted">
                Conscientização e combate à violência contra a mulher.
              </p>
            </div>
          </div>
          <p className="text-xs tracking-widest uppercase text-muted/70">
            Em emergência, ligue 190 · Denuncie pelo 180
          </p>
        </div>
      </footer>

      {/* FIXED CTA */}
      <a
        href="tel:180"
        aria-label="Ligar para o 180 — Central de Atendimento à Mulher"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:bg-accent-strong"
      >
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 rounded-full bg-white animate-[pulse-soft_2s_ease-in-out_infinite]"
        />
        Denuncie · 180
      </a>
    </div>
  );
}
