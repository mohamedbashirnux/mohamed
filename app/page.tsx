import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import { EMAIL, GITHUB, LINKEDIN, marqueeItems, projects, skillGroups } from "./data";

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-12 flex items-baseline gap-4">
      <span className="font-mono text-sm tracking-widest text-accent">{index} /</span>
      <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="glow-accent absolute -top-32 right-0 h-[36rem] w-[36rem]" aria-hidden />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-16 md:px-8">
        <Reveal>
          <p className="mb-6 font-mono text-xs tracking-[0.25em] text-muted sm:text-sm">
            <span className="text-accent">{"//"}</span> FULL-STACK DEVELOPER — MOBILE &amp; WEB
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="text-[clamp(2.6rem,9vw,6.5rem)] font-bold uppercase leading-[0.95] tracking-tight">
            Mohamed-Amiin
            <br />
            <span className="text-outline">Bashir</span>
            <span className="text-accent">.</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I build products end-to-end — Flutter apps on mobile, React &amp; Next.js on the
            web, PHP and Node APIs underneath, and the databases that hold it all together.
            Clean, simple code that solves real problems.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-8 flex flex-wrap items-center gap-4 font-mono text-xs tracking-wider text-muted">
            <span className="flex items-center gap-2 rounded-full border border-line px-4 py-2">
              <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
              OPEN TO WORK
            </span>
            <span className="rounded-full border border-line px-4 py-2">
              BASED IN MOGADISHU, SOMALIA
            </span>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="rounded-full bg-accent px-7 py-3 font-mono text-sm font-bold tracking-wider text-[#0a0a0a] transition-transform hover:-translate-y-0.5"
            >
              SEE THE WORK ↓
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-7 py-3 font-mono text-sm tracking-wider transition-colors hover:border-accent hover:text-accent"
            >
              GITHUB ↗
            </a>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-muted">
        SCROLL<span className="blink text-accent">_</span>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden border-y border-line py-4" aria-hidden>
      <div className="marquee-track flex items-center gap-8">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-8 font-mono text-sm uppercase tracking-[0.2em] text-muted"
          >
            {item} <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <SectionHeading index="01" title="Selected Work" />
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100}>
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
              <div className="mb-5 flex items-start justify-between">
                <span className="font-mono text-xs tracking-widest text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex gap-3 font-mono text-xs tracking-wider">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      LIVE ↗
                    </a>
                  )}
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    CODE ↗
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-bold tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block font-mono text-sm tracking-wider text-muted transition-colors hover:text-accent"
        >
          + 20 MORE REPOSITORIES ON GITHUB ↗
        </a>
      </Reveal>
    </section>
  );
}

const stats = [
  { value: "4+", label: "Years writing code" },
  { value: "28+", label: "Public repositories" },
  { value: "2", label: "Platforms — mobile & web" },
  { value: "1%", label: "Better every single day" },
];

function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading index="02" title="About" />
        </Reveal>

        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                I&apos;m a self-driven developer from Mogadishu. Since 2022 I&apos;ve been
                shipping across the whole stack — quiz platforms for schools, factory
                dashboards, humanitarian APIs, habit trackers, and machine-learning
                experiments.
              </p>
              <p>
                My belief is simple:{" "}
                <span className="text-foreground">discipline beats motivation</span>.
                Motivation shows up some days; discipline shows up every day. That&apos;s
                how projects actually get finished.
              </p>
              <p>
                I care about clean, simple code — the kind the next person can read — and
                about building things that matter for the people around me.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-5">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-panel p-6">
                  <span className="font-mono text-4xl font-bold text-accent sm:text-5xl">
                    {s.value}
                  </span>
                  <span className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
                    {s.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading index="03" title="Skills" />
        </Reveal>

        <div>
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 60}>
              <div className="grid gap-4 border-t border-line py-8 last:border-b sm:grid-cols-[180px_1fr] sm:gap-8">
                <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-line px-4 py-1.5 text-sm text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div
        className="glow-accent absolute left-1/2 top-1/2 h-[30rem] w-[40rem] -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 py-28 text-center md:px-8 md:py-36">
        <Reveal>
          <p className="text-[clamp(1.8rem,6vw,4.5rem)] font-bold uppercase leading-tight tracking-tight">
            Discipline <span className="text-accent">&gt;</span> Motivation
          </p>
          <p className="mt-6 font-mono text-sm tracking-[0.25em] text-muted">
            DAILY GOAL: BETTER THAN YESTERDAY
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading index="04" title="Contact" />
        </Reveal>

        <Reveal delay={100}>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Have a project in mind, a role to fill, or just want to talk code? My inbox is
            open.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="group mt-8 inline-block text-[clamp(1.6rem,5vw,3.5rem)] font-bold tracking-tight underline-offset-8 transition-colors hover:text-accent hover:underline"
          >
            Let&apos;s build{" "}
            <span className="inline-block transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>
          </a>
          <p className="mt-4 font-mono text-sm tracking-wider text-muted">{EMAIL}</p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-12 flex flex-wrap gap-4 font-mono text-xs tracking-wider">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-5 py-2.5 transition-colors hover:border-accent hover:text-accent"
            >
              GITHUB ↗
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-5 py-2.5 transition-colors hover:border-accent hover:text-accent"
            >
              LINKEDIN ↗
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full border border-line px-5 py-2.5 transition-colors hover:border-accent hover:text-accent"
            >
              EMAIL ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 font-mono text-[11px] tracking-wider text-muted sm:flex-row md:px-8">
        <span>© 2026 MOHAMED-AMIIN BASHIR — MOGADISHU, SOMALIA</span>
        <span>
          BETTER THAN YESTERDAY<span className="blink text-accent">_</span>
        </span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Skills />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
