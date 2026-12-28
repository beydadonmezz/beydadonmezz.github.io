// The Sandbots home page in the site's game page design (src/app/[game]/page.tsx), with two differences: the game is played
// sideways, so its pictures are wide, and there is a Turkish version. Source: tools/web/site in the Sandbots repo.
import { GameIcon } from "@/components/GameIcon";
import { GameLink } from "@/components/GameLink";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { games } from "@/data/games";
import type { Game } from "@/data/types";
import { content, follow, shots, type Lang } from "./content";

const APPLE =
  "M788 341c-6 4-108 62-108 190 0 149 131 201 135 203-1 3-21 72-69 142-43 62-88 124-156 124s-85-40-164-40c-77 0-104 41-166 41s-106-57-156-127C46 792 0 665 0 544c0-194 126-297 250-297 66 0 121 43 162 43 40 0 102-46 177-46 29 0 131 3 199 97zM554 159c31-37 53-88 53-139 0-7-1-14-2-20-51 2-111 34-147 76-28 32-55 83-55 135 0 8 1 16 2 18 3 1 9 1 14 1 45 0 103-30 135-71z";
const PLAY =
  "M3.6 1.8a1.4 1.4 0 0 0-.6 1.2v18c0 .5.2.9.6 1.2L13.9 12 3.6 1.8zm11.4 11.3 2.6 2.6-11.9 6.8 9.3-9.4zm0-2.2L5.7 1.5l11.9 6.8-2.6 2.6zm3.9-1.8 3 1.7c.8.5.8 1.9 0 2.4l-3 1.7-2.9-2.9 2.9-2.9z";

/** A store button like the other games' (AppStoreButton.tsx), in both languages; "coming soon" until games.ts has the link. */
function Store({ url, store, lang }: { url?: string | null; store: "app" | "play"; lang: Lang }) {
  const c = content[lang];
  const inner = (
    <>
      <svg viewBox={store === "app" ? "0 0 814 1000" : "0 0 24 24"} aria-hidden className={`size-7 ${url ? "" : "opacity-60"}`} fill="currentColor">
        <path d={store === "app" ? APPLE : PLAY} />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className={`text-[0.7rem] tracking-wide ${url ? "" : "text-muted"}`}>{(url ? c.get : c.soon)[store]}</span>
        <span className="text-lg font-semibold tracking-tight">{store === "app" ? "App Store" : "Google Play"}</span>
      </span>
    </>
  );
  if (!url)
    return (
      <span role="link" aria-disabled="true" className="inline-flex h-16 cursor-not-allowed items-center gap-3 rounded-2xl border border-dashed border-fg/30 px-5 text-fg/75">
        {inner}
      </span>
    );
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-16 items-center gap-3 rounded-2xl bg-fg px-5 text-bg transition-transform duration-500 hover:-translate-y-0.5 active:scale-95"
    >
      {inner}
    </a>
  );
}

export function Landing({ game, lang }: { game: Game; lang: Lang }) {
  const c = content[lang];
  const pics = shots(lang);
  const root = lang === "tr" ? "/sandbots/tr/" : "/sandbots/";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: c.name,
    description: c.tagline,
    gamePlatform: c.platforms,
    operatingSystem: "iOS, Android",
    applicationCategory: "Game",
    ...(game.appStoreUrl ? { url: game.appStoreUrl } : {}),
  };

  return (
    <main id="main" tabIndex={-1}>
      {/* Hero */}
      <section className="gutter relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-48 left-1/2 size-[140vw] max-w-[1400px] max-h-[1400px] -translate-x-1/2 rounded-full opacity-30 md:left-[70%]"
          style={{ background: "radial-gradient(closest-side, var(--game-accent), transparent)" }}
        />
        <div className="relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <GameIcon game={game} size={112} eager sizes="(max-width: 767px) 96px, 112px" className="max-md:!size-24" />
            <p className="eyebrow mt-10" style={{ color: "var(--game-fg)" }}>
              {c.eyebrow}
            </p>
            <h1 tabIndex={-1} className="mt-4 font-display text-[clamp(2.75rem,6.4vw,6rem)] leading-[0.9] font-semibold tracking-[-0.05em] break-words">
              {c.name}
            </h1>
            <p className="mt-8 max-w-[30ch] text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug tracking-tight">{c.tagline}</p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Store url={game.appStoreUrl} store="app" lang={lang} />
              <Store url={game.playStoreUrl} store="play" lang={lang} />
              <p className="text-sm text-muted">
                {c.platforms}
                {" · "}
                <a href={c.other.href} hrefLang={c.other.lang} lang={c.other.lang} title={c.other.title} className="text-fg/80 underline underline-offset-4 hover:text-fg">
                  {c.other.label}
                </a>
              </p>
            </div>
          </div>

          {/* Two of the store pictures, laid over each other like the other games' phones, but sideways. */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto w-[92%] max-w-[640px] pt-[34%] lg:mr-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pics[2].src}
                srcSet={pics[2].srcSet}
                sizes="(max-width: 700px) 74vw, 520px"
                fetchPriority="low"
                alt=""
                width={pics[2].width}
                height={pics[2].height}
                className="absolute top-0 -left-[3%] w-[82%] rotate-[-6deg] rounded-[1.4rem] opacity-80 shadow-2xl shadow-shadow/60"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pics[0].src}
                srcSet={pics[0].srcSet}
                sizes="(max-width: 700px) 86vw, 640px"
                fetchPriority="high"
                alt={pics[0].alt}
                width={pics[0].width}
                height={pics[0].height}
                className="relative w-full rotate-[3deg] rounded-[1.6rem] shadow-2xl shadow-shadow/70"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About the game */}
      <section className="gutter border-t border-line py-20 md:py-32" aria-labelledby="about-game">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="01">{c.about}</SectionLabel>
            <h2 id="about-game" className="sr-only">
              {c.aboutTitle}
            </h2>
          </div>
          <div className="space-y-6 md:col-span-8">
            {c.description.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p
                  className={
                    i === 0
                      ? "font-display text-[clamp(1.6rem,3.4vw,2.75rem)] leading-[1.12] font-medium tracking-[-0.025em]"
                      : "max-w-[62ch] text-lg leading-relaxed text-fg/75"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="gutter border-t border-line py-20 md:py-32" aria-labelledby="features">
        <SectionLabel index="02">{c.highlights}</SectionLabel>
        <h2 id="features" className="sr-only">
          {c.highlights}
        </h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 3) * 0.08} className="rounded-3xl border border-line bg-bg-raised p-7 md:p-8">
              <span className="font-mono text-xs" style={{ color: "var(--game-fg)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-fg/70">{f.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Screenshots */}
      <section className="border-t border-line py-20 md:py-32" aria-labelledby="screens">
        <div className="gutter">
          <SectionLabel index="03">{c.screens}</SectionLabel>
          <h2 id="screens" className="sr-only">
            {c.screens}
          </h2>
        </div>
        <ul
          className="gutter mt-12 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto pb-6 [scrollbar-width:thin] md:gap-6"
          tabIndex={0}
          aria-label={c.screensLabel}
        >
          {pics.map((s) => (
            <li key={s.src} className="w-[min(86vw,600px)] shrink-0 snap-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.src}
                srcSet={s.srcSet}
                sizes="(max-width: 700px) 86vw, 600px"
                alt={s.alt}
                width={s.width}
                height={s.height}
                loading="lazy"
                decoding="async"
                className="w-full rounded-[1.6rem] border border-line"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Help + legal */}
      <section className="gutter border-t border-line py-20 md:py-28" aria-labelledby="help">
        <SectionLabel index="04">{c.help}</SectionLabel>
        <h2 id="help" className="sr-only">
          {c.helpTitle}
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(["support", "privacy", "terms", "delete-data"] as const).map((k) => (
            <li key={k}>
              <a
                href={`${root}${k}/`}
                className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-line p-6 transition-colors duration-500 hover:border-fg/30"
              >
                <span className="font-display text-xl font-medium tracking-tight">{c.pages[k]}</span>
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
          {game.supportEmail && (
            <p>
              {c.email}{" "}
              <a
                href={`mailto:${game.supportEmail}?subject=${encodeURIComponent("Sandbots")}`}
                className="text-fg/85 underline underline-offset-4 hover:text-fg"
              >
                {game.supportEmail}
              </a>
            </p>
          )}
          <p>
            {c.follow}{" "}
            {follow.map(([name, href], i) => (
              <span key={name}>
                {i > 0 && " · "}
                <a href={href} rel="me noopener noreferrer" target="_blank" className="text-fg/85 underline underline-offset-4 hover:text-fg">
                  {name}
                </a>
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* More games */}
      <section className="gutter border-t border-line py-20 md:py-28" aria-labelledby="more-games">
        <h2 id="more-games" className="eyebrow">
          {c.more}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {games
            .filter((g) => g.slug !== game.slug)
            .map((g) => (
              <li key={g.slug} lang="en">
                <GameLink
                  game={g}
                  className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors duration-500 hover:border-fg/30"
                >
                  <GameIcon game={g} size={56} className="transition-transform duration-500 group-hover:-rotate-6" />
                  <span className="min-w-0">
                    <span className="block truncate font-display text-lg font-semibold tracking-tight">{g.name}</span>
                    <span className="block truncate text-sm text-muted">{g.subtitle}</span>
                  </span>
                </GameLink>
              </li>
            ))}
        </ul>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
