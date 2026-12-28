// Every Sandbots page: /sandbots/, /sandbots/{support,privacy,terms,delete-data}/ and the same under /sandbots/tr/.
// Written by tools/web/build_pages.py of the Sandbots repo (source: tools/web/site there): never edit it here.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { GameHeader } from "@/components/GameHeader";
import { LegalPage } from "@/components/LegalPage";
import { gameStyle, getGame } from "@/lib/games";
import { content, type Lang } from "../_parts/content";
import { Landing } from "../_parts/Landing";
import { legal, type LegalKey } from "../_parts/legal";

const KEYS: LegalKey[] = ["support", "privacy", "terms", "delete-data"];
type Params = { params: Promise<{ page?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [[], ["tr"]].flatMap((p) => [{ page: p }, ...KEYS.map((k) => ({ page: [...p, k] }))]);
}

function read(page: string[] = []): { lang: Lang; key?: LegalKey } {
  const lang: Lang = page[0] === "tr" ? "tr" : "en";
  const rest = lang === "tr" ? page.slice(1) : page;
  const key = rest[0] as LegalKey | undefined;
  if (rest.length > 1 || (key && !KEYS.includes(key))) notFound();
  return { lang, key };
}

const path = (lang: Lang, key?: LegalKey) => `/sandbots/${lang === "tr" ? "tr/" : ""}${key ? `${key}/` : ""}`;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, key } = read((await params).page);
  const c = content[lang];
  const title = key ? `${legal[lang][key].doc.title} · ${c.name}` : c.name;
  const description = key ? legal[lang][key].description : c.meta;
  const url = path(lang, key);
  const images = [{ url: `/sandbots/assets/share-${lang}.jpg`, width: 1200, height: 630, alt: c.name }];
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: path("en", key), tr: path("tr", key), "x-default": path("en", key) } },
    openGraph: { title, description, url, locale: lang === "tr" ? "tr_TR" : "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

export default async function SandbotsPage({ params }: Params) {
  const { lang, key } = read((await params).page);
  const c = content[lang];
  const entry = getGame("sandbots");
  // The shared header links to /<slug>/ and to the privacy policy: in Turkish, to the Turkish ones.
  const game = { ...entry, name: c.name };
  const headed = lang === "tr" ? { ...game, slug: "sandbots/tr", legal: { ...entry.legal, privacy: path("tr", "privacy") } } : game;
  const other: Lang = lang === "en" ? "tr" : "en";

  return (
    <div className="game-scope" style={gameStyle(entry)} lang={lang}>
      <GameHeader game={headed} />
      <div className="page-enter">
        {key ? (
          <LegalPage
            game={game}
            doc={legal[lang][key].doc}
            lang={lang}
            label={c.labels[key]}
            nav={KEYS.map((k) => ({ href: path(lang, k), label: c.pages[k], current: k === key }))}
            alternate={{ href: path(other, key), label: c.other.label, lang: other, title: c.other.title }}
          />
        ) : (
          <Landing game={game} lang={lang} />
        )}
      </div>
      <div lang="en">
        <Footer />
      </div>
    </div>
  );
}
