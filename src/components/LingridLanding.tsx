import QRCode from "qrcode";
import { Baloo_2 } from "next/font/google";
import Link from "next/link";
import { GameIcon } from "@/components/GameIcon";
import { Reveal } from "@/components/Reveal";
import { StoreButtons } from "@/components/StoreButtons";
import { games } from "@/data/games";
import { profile } from "@/data/profile";
import { getGame, isExternal } from "@/lib/games";
import { screenSrcSet } from "@/lib/images";
import { QR_TARGET, redirectScript } from "@/lib/lingrid-links";
import css from "./LingridLanding.module.css";

/** The app's own typeface (OFL). */
const baloo = Baloo_2({ subsets: ["latin", "latin-ext"], weight: ["700", "800"], display: "swap" });

type Lang = "tr" | "en";

const ART = "/games/lingrid/art";
/** One picture and one pastel of the app per highlight, in the order of `features`. */
const CARDS = [
  { art: "karo-search", w: 639, h: 639, tone: css.violet },
  { art: "flame", w: 420, h: 480, tone: css.peach },
  { art: "karo-listen", w: 690, h: 600, tone: css.sky },
  { art: "chest", w: 570, h: 528, tone: css.butter },
  { art: "trophy", w: 192, h: 192, tone: css.mint },
  { art: null, w: 0, h: 0, tone: css.rose },
];
/** The five themes of the app, spelled out on tiles for the last highlight. */
const THEMES: [string, string, string][] = [
  ["C", "#5A45F0", "#fff"],
  ["O", "#CF2876", "#fff"],
  ["L", "#93284F", "#fff"],
  ["O", "#9A2FD3", "#fff"],
  ["R", "#FFC21F", "#4A3000"],
];
/** Drifting letters of the hero: letter, size (rem), place, turn. */
const DRIFT: [string, number, React.CSSProperties, number][] = [
  ["A", 4.6, { left: "57%", bottom: "30%" }, -14],
  ["K", 3.4, { left: "46%", top: "9%" }, 10],
  ["E", 4.4, { right: "4%", top: "12%" }, 14],
  ["N", 3.2, { left: "38%", bottom: "10%" }, 8],
  ["R", 5.4, { right: "7%", bottom: "9%" }, -10],
];

const tr = {
  eyebrow: "Çengel bulmaca",
  tagline: "Türkçe ipucu, İngilizce cevap. Bulmaca çözerek kelime öğren.",
  // Search text spells the brand "Lingrid": all-caps LINGRID lower-cases to "lıngrıd" under Turkish rules.
  metaTitle: "Lingrid: Çengel Bulmaca ile İngilizce kelime öğren",
  metaDescription: "Lingrid'de her ipucu bir Türkçe kelime, cevap İngilizce karşılığı. A1'den B2'ye 850'den fazla çengel bulmaca, her gün yeni bir bulmaca. iPhone ve Android'de ücretsiz.",
  meta: "iPhone, iPad ve Android · Ücretsiz · Hesap gerekmez",
  karoAlt: "Karo, LINGRID'in maskotu, el sallıyor",
  qrTitle: "Telefonunla tara",
  qrText: "Kamerayı karekoda tut, mağaza sayfası açılsın.",
  qrAlt: "LINGRID indirme karekodu",
  how: "Nasıl oynanır",
  steps: [
    { title: "İpucuna dokun", body: "Her ipucu kutusunda Türkçe bir kelime var." },
    { title: "Oku takip et", body: "Ok, kelimenin nereden başlayıp hangi yöne gittiğini gösterir." },
    { title: "İngilizcesini yaz", body: "Kelime tamamlanınca okunuşunu duyarsın." },
  ],
  clue: "güneş",
  help1: "Takıldın mı?",
  help2: "Bir harfi ya da bütün kelimeyi puanla aç. Seviye bulmacalarında kısa bir reklam izleyerek de açabilirsin.",
  highlights: "Oyunda neler var",
  features: [
    { title: "850+ bulmaca, A1'den B2'ye", body: "Kısa bir sınavla seviyeni bul, oradan başla. Yol boyunca ünite ünite ilerle." },
    { title: "Her gün yeni bir bulmaca", body: "Günün Bulmacası herkes için aynı. Her gün çöz, serini büyüt." },
    { title: "Kelimelerin defterinde", body: "Çözdüğün kelimeler anlamıyla birlikte defterinde. Dinle, zorlandıklarını işaretle, kartlarla tekrar et." },
    { title: "Yıldızlar, görevler, sandık", body: "Hatasız çöz, üç yıldızı kap. Günlük görevleri bitirince sandık açılır." },
    { title: "Herkesle yarış", body: "Günlük ve tüm zamanlar sıralamasında yerini gör. Rumuz seçmek sana kalmış." },
    { title: "Rengini seç", body: "Beş renk teması, açık ya da koyu. Bütün uygulama senin renginde." },
  ],
  screens: "Uygulamadan ekranlar",
  screensLabel: "LINGRID ekran görüntüleri, yatay kaydır",
  shots: ["Bulmaca", "Ana sayfa", "Bulmaca sonu", "Kelime defteri", "Seviye sınavı", "Sıralama", "Profil", "Temalar"],
  shotsNote: "Ekranlardaki oyuncu adları ve puanlar örnektir.",
  alts: [
    "Bir seviye bulmacası çözülürken: Türkçe ipuçları, İngilizce cevaplar",
    "Ana sayfa: Günün Bulmacası, görevler ve bulmaca yolu",
    "Biten bulmaca: üç yıldız, elmas ve öğrenilen kelimeler",
    "Kelime defteri: İngilizce kelimeler, anlamları ve dinleme düğmesi",
    "Seviye sınavının girişi: 20 soru",
    "Tüm zamanlar sıralaması",
    "Profil: seri, kelime, yıldız ve rozetler",
    "Beş renk teması",
  ],
  ctaTitle: "Karo seni bekliyor",
  ctaText: "İlk bulmacan birkaç dakika sürer.",
  help: "Yardım ve yasal",
  support: "Destek",
  privacy: "Gizlilik Politikası",
  terms: "Kullanım Koşulları",
  more: "Diğer oyunlar",
  email: "E-posta",

};

export async function LingridLanding({ lang }: { lang: Lang }) {
  const game = getGame("lingrid");
  const en = lang === "en";
  const qr = await QRCode.toString(QR_TARGET, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#14121f", light: "#ffffff" } });
  const qrSrc = `data:image/svg+xml;utf8,${encodeURIComponent(qr)}`;
  const t = en
    ? {
        eyebrow: "Arrow crossword",
        tagline: "Turkish clue, English answer. Learn words by solving crosswords.",
        meta: "iPhone, iPad and Android · Free · No account needed",
        karoAlt: "Karo, the LINGRID mascot, waving",
        qrTitle: "Scan with your phone",
        qrText: "Point the camera at the code to open the store page.",
        qrAlt: "LINGRID download QR code",
        how: "How to play",
        steps: [
          { title: "Tap a clue", body: "Every clue tile holds a Turkish word." },
          { title: "Follow the arrow", body: "The arrow shows where the word starts and which way it runs." },
          { title: "Type it in English", body: "Finish the word and hear how it is said." },
        ],
        clue: "güneş",
        help1: "Stuck?",
        help2: "Reveal a letter or the whole word with points. In level puzzles a short ad does it too.",
        highlights: "What is inside",
        features: game.features,
        screens: "Screens from the app",
        screensLabel: "LINGRID screenshots, scroll horizontally",
        shots: ["Puzzle", "Home", "Puzzle done", "Word notebook", "Level test", "Leaderboard", "Profile", "Themes"],
        shotsNote: "Player names and scores on the screens are samples. The app is in Turkish.",
        alts: game.screenshots.map((s) => s.alt),
        ctaTitle: "Karo is waiting for you",
        ctaText: "Your first puzzle takes a few minutes.",
        help: "Help and legal",
        support: "Support",
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        more: "More games",
        email: "Email",
      }
    : tr;
  const l = en ? game.legal : { ...game.legal, ...game.legal.tr };
  const legal = [
    { label: t.support, href: l.support },
    { label: t.privacy, href: l.privacy },
    { label: t.terms, href: l.terms },
  ].filter((x): x is { label: string; href: string } => !!x.href);
  const shots = game.screenshots;
  const others = games.filter((g) => g.slug !== game.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.name,
    alternateName: ["Lingrid", "Lingrid: Çengel Bulmaca"],
    description: t.tagline,
    inLanguage: lang,
    gamePlatform: ["iOS", "Android"],
    operatingSystem: "iOS, Android",
    applicationCategory: "Game",
    author: { "@type": "Person", name: profile.name, url: profile.siteUrl },
    image: `${profile.siteUrl}${game.iconLarge}`,
  };

  return (
    <main id="main" tabIndex={-1} lang={lang}>
      {/* Smart link: only the Turkish main page carries the redirect script. */}
      {!en && <script dangerouslySetInnerHTML={{ __html: redirectScript }} />}

      <section className={`gutter relative isolate overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24 ${css.hero}`}>
        <div aria-hidden className={`absolute inset-0 -z-10 ${baloo.className}`}>
          {DRIFT.map(([letter, size, place, turn]) => (
            <span key={letter} className={css.drift} style={{ ...place, width: `${size}rem`, height: `${size}rem`, fontSize: `${size * 0.55}rem`, transform: `rotate(${turn}deg)` }}>
              {letter}
            </span>
          ))}
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <GameIcon game={game} size={88} eager sizes="88px" className="ring-4 ring-white/25" />
              <p className={`text-xl font-bold md:text-2xl ${baloo.className} ${css.sun}`}>{t.eyebrow}</p>
            </div>
            <h1 tabIndex={-1} className={`mt-7 text-[clamp(4rem,12vw,9.5rem)] ${baloo.className} ${css.title}`}>
              {game.name}
            </h1>
            <p className="mt-5 max-w-[26ch] text-[clamp(1.35rem,2.3vw,1.9rem)] leading-snug font-medium text-balance">{t.tagline}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <StoreButtons lang={lang} />
            </div>
            <p className="mt-5 text-sm text-white/85">{t.meta}</p>
            <div className="mt-8 hidden max-w-sm items-center gap-5 rounded-3xl bg-white/12 p-4 md:flex">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qrSrc} alt={t.qrAlt} width={112} height={112} className="size-28 shrink-0 rounded-2xl" />
              <p className="text-sm leading-snug">
                <span className={`block text-xl font-bold ${baloo.className}`}>{t.qrTitle}</span>
                <span className="text-white/85">{t.qrText}</span>
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[16.5rem] -translate-x-3.5 sm:max-w-[21rem] lg:col-span-5 lg:max-w-[19rem] lg:-translate-x-4 xl:max-w-[23rem] xl:translate-x-0">
            <div className={`absolute top-[7%] right-[-9%] w-[74%] rotate-[9deg] ${css.phone} ${css.phoneSmall}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shots[1].src} srcSet={screenSrcSet(shots[1])} sizes="260px" fetchPriority="low" alt="" width={800} height={1738} />
            </div>
            <div className={`relative w-[78%] rotate-[-3deg] ${css.phone}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shots[0].src} srcSet={screenSrcSet(shots[0])} sizes="290px" alt={t.alts[0]} width={800} height={1738} fetchPriority="high" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${ART}/karo-wave.webp`} alt={t.karoAlt} width={690} height={600} className={`absolute right-[-4%] bottom-[-3%] w-[56%] drop-shadow-2xl ${css.sway}`} />
          </div>
        </div>
      </section>

      <section className="gutter py-16 md:py-24" aria-labelledby="how">
        <h2 id="how" className={`text-[clamp(2.1rem,4.6vw,3.5rem)] ${baloo.className} ${css.heading}`}>
          {t.how}
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {t.steps.map((x, i) => (
            <Reveal as="li" key={x.title} delay={i * 0.08} className="rounded-[1.75rem] border border-line bg-bg-raised p-6 md:p-7">
              <div aria-hidden className={`flex gap-2 ${baloo.className}`}>
                <span className={`${css.tile} ${css.clue} ${i === 0 ? css.clueOn : ""} ${i > 0 ? css.arrow : ""}`}>{t.clue}</span>
                {["S", "U", "N"].map((letter) => (
                  <span key={letter} className={`${css.tile} ${i === 2 ? css.found : css.empty}`}>
                    {i === 2 ? letter : ""}
                  </span>
                ))}
              </div>
              <h3 className={`mt-6 text-2xl font-bold ${baloo.className}`}>
                {i + 1}. {x.title}
              </h3>
              <p className="mt-1 leading-relaxed text-fg/75">{x.body}</p>
            </Reveal>
          ))}
        </ol>
        <div className={`mt-4 flex items-center gap-5 p-5 md:gap-8 md:px-8 ${css.card} ${css.violet}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${ART}/karo-think.webp`} alt="" width={690} height={600} loading="lazy" decoding="async" className="w-24 shrink-0 md:w-36" />
          <p className="leading-relaxed">
            <span className={`block text-xl font-bold text-[#2c264c] md:text-2xl ${baloo.className}`}>{t.help1}</span>
            {t.help2}
          </p>
        </div>
      </section>

      <section className="gutter pb-16 md:pb-24" aria-labelledby="features">
        <h2 id="features" className={`text-[clamp(2.1rem,4.6vw,3.5rem)] ${baloo.className} ${css.heading}`}>
          {t.highlights}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 3) * 0.08} className={`flex flex-col p-7 md:p-8 ${css.card} ${CARDS[i].tone}`}>
              {CARDS[i].art ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`${ART}/${CARDS[i].art}.webp`} alt="" width={CARDS[i].w} height={CARDS[i].h} loading="lazy" decoding="async" className="h-28 w-auto self-start object-contain" />
              ) : (
                <span aria-hidden className={`flex h-28 items-center gap-1.5 ${baloo.className}`}>
                  {THEMES.map(([letter, bg, ink], k) => (
                    <span key={k} className={`${css.tile} ${css.theme}`} style={{ background: bg, color: ink, transform: `rotate(${k % 2 ? 4 : -4}deg)` }}>
                      {letter}
                    </span>
                  ))}
                </span>
              )}
              <h3 className={`mt-5 text-[1.7rem] leading-tight font-bold ${baloo.className}`}>{f.title}</h3>
              <p className="mt-2 leading-relaxed">{f.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="pb-14 md:pb-20" aria-labelledby="screens">
        <div className="gutter">
          <h2 id="screens" className={`text-[clamp(2.1rem,4.6vw,3.5rem)] ${baloo.className} ${css.heading}`}>
            {t.screens}
          </h2>
        </div>
        <ul
          className="gutter mt-8 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto pb-6 [scrollbar-width:thin] md:gap-7"
          tabIndex={0}
          aria-label={t.screensLabel}
        >
          {shots.map((s, i) => (
            <li key={s.src} className="w-[min(64vw,15.5rem)] shrink-0 snap-start">
              <div className={`${css.phone} ${css.phoneSmall} !shadow-none`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} srcSet={screenSrcSet(s)} sizes="(max-width: 480px) 64vw, 248px" alt={t.alts[i]} width={s.width} height={s.height} loading="lazy" decoding="async" />
              </div>
              <p className={`mt-3 text-center text-lg font-bold ${baloo.className}`}>{t.shots[i]}</p>
            </li>
          ))}
        </ul>
        <p className="gutter text-sm text-muted">{t.shotsNote}</p>
      </section>

      <section className="gutter pb-16 md:pb-24">
        <div className={`grid items-center gap-6 rounded-[2.25rem] p-8 md:grid-cols-[1fr_auto] md:p-12 ${css.hero}`}>
          <div>
            <h2 className={`text-[clamp(2.2rem,5vw,4rem)] ${baloo.className} ${css.heading}`}>{t.ctaTitle}</h2>
            <p className="mt-2 text-lg text-white/90">{t.ctaText}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <StoreButtons lang={lang} />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${ART}/karo-cheer.webp`} alt="" width={690} height={600} loading="lazy" decoding="async" className="w-48 justify-self-center md:w-72" />
        </div>
      </section>

      <section className="gutter border-t border-line py-14 md:py-20" aria-labelledby="help">
        <h2 id="help" className="eyebrow">
          {t.help}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {legal.map((x) => (
            <li key={x.href}>
              <a
                href={x.href}
                {...(isExternal(x.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-line p-6 transition-colors duration-500 hover:border-fg/30"
              >
                <span className="font-display text-xl font-medium tracking-tight">{x.label}</span>
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
        {game.supportEmail && (
          <p className="mt-6 text-sm text-muted">
            {t.email}{" "}
            <a
              href={`mailto:${game.supportEmail}?subject=${encodeURIComponent(`${game.name} support`)}`}
              className="text-fg/85 underline underline-offset-4 hover:text-fg"
            >
              {game.supportEmail}
            </a>
          </p>
        )}
      </section>

      <section className="gutter border-t border-line py-20 md:py-28" aria-labelledby="more-games">
        <h2 id="more-games" className="eyebrow">
          {t.more}
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {others.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/${g.slug}/`}
                lang="en"
                className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors duration-500 hover:border-fg/30"
              >
                <GameIcon game={g} size={56} className="transition-transform duration-500 group-hover:-rotate-6" />
                <span className="min-w-0">
                  <span className="block truncate font-display text-lg font-semibold tracking-tight">{g.name}</span>
                  <span className="block truncate text-sm text-muted">{g.subtitle}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}

export function lingridMetadata(lang: Lang) {
  const game = getGame("lingrid");
  const en = lang === "en";
  const title = en ? `${game.name}: ${game.subtitle}` : tr.metaTitle;
  const description = en ? game.tagline : tr.metaDescription;
  const path = en ? "/lingrid/en/" : "/lingrid/";
  return {
    title: en ? title : { absolute: title },
    description,
    alternates: { canonical: path, languages: { tr: "/lingrid/", en: "/lingrid/en/", "x-default": "/lingrid/" } },
    openGraph: {
      title,
      description,
      url: path,
      locale: en ? "en_US" : "tr_TR",
      images: [{ url: game.iconLarge!, width: 1024, height: 1024, alt: `${game.name}` }],
    },
    twitter: { card: "summary" as const, title, description },
  };
}
