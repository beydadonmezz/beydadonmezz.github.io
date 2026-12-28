// Words of the Sandbots home page, English and Turkish. Source: tools/web/site in the Sandbots repo (never edit the copy in the site repo).
export type Lang = "en" | "tr";

/** The store pictures (tools/store/diorama.sh, shape "phone"), in the order of the stores. */
const names = ["1_buried", "2_tools", "3_robots", "4_belts", "5_city", "6_finds", "7_friends", "8_ride"];

export const shots = (lang: Lang) =>
  names.map((n, i) => ({
    src: `/sandbots/assets/screens/${lang}/${n}-1200.webp`,
    srcSet: [640, 1200, 1800].map((w) => `/sandbots/assets/screens/${lang}/${n}-${w}.webp ${w}w`).join(", "),
    width: 1200,
    height: 552,
    alt: content[lang].alts[i],
  }));

export const follow = [
  ["Instagram", "https://www.instagram.com/codiontech/"],
  ["TikTok", "https://www.tiktok.com/@codiontech"],
  ["Facebook", "https://www.facebook.com/profile.php?id=61595323992918"],
  ["X", "https://x.com/codiontech"],
];

export const content = {
  en: {
    name: "Sandbots: Sand Digging Game",
    eyebrow: "Dig up a buried city",
    tagline: "Dig the desert by hand, build a team of little robots and bring a buried city back to light.",
    meta: "A cosy first-person digging game: clear the desert sand, sell it to Raza, build a team of little robots, dig with friends and free a buried city.",
    platforms: "For iPhone, iPad and Android",
    soon: { app: "Coming soon to the", play: "Coming soon to" },
    get: { app: "Download on the", play: "Get it on" },
    other: { label: "Türkçe", href: "/sandbots/tr/", lang: "tr", title: "Bu sayfanın Türkçesi" },
    about: "The game",
    aboutTitle: "About Sandbots",
    description: [
      "Start with your bare hand, then a spoon, a ladle and ever bigger shovels. Dig up a city that was buried in one night.",
      "Carry the desert sand to Raza's caravanserai, sell it, and build a team of cheerful little robots and big vehicles that dig with you. Street by street the city of Zerah comes back into the light, and Bit, the first robot you wake, wants to know why the sand came.",
      "A paid game. Optional packs give new looks or a faster start; the whole story can be reached by playing. It plays offline, and only playing with friends needs the internet. In 18 languages.",
    ],
    highlights: "Highlights",
    features: [
      { title: "Dig by hand", body: "Eight tools, from your bare hand to a sand gun. The sand gives way where you dig, and stays dug." },
      { title: "Build your team", body: "Scoopy digs, Hoovy vacuums, the Antbots swarm, Ping finds treasure and the Mole tunnels. Trucks and a giant excavator follow, and they keep working while you are away." },
      { title: "Lay your own lines", body: "Put down belts and hoppers wherever you like, and send each robot and vehicle to the part of the city you choose." },
      { title: "Play with friends", body: "Up to four explorers in one city, joined with a room code. Coins and upgrades are shared. There is no chat, only friendly gestures." },
      { title: "Uncover the story", body: "Houses, shops, old wrecks and temples come out of the sand. Fill the museum and find out what happened to the Great Hourglass." },
      { title: "Made to relax", body: "No timers and no way to lose. Day turns to night, sandstorms pass, and the sand always waits for you." },
    ],
    screens: "Screenshots",
    screensLabel: "Sandbots screenshots, scroll horizontally",
    alts: [
      "An explorer digs in the dunes; the buried city lies under the sand",
      "The digging tools side by side, from a spoon to a sand gun",
      "Little robots and a big digger clearing sand",
      "A conveyor belt carrying sand from a hopper to a truck",
      "The lost city standing on a phone, with its great hourglass",
      "Treasures from the sand in front of the museum window",
      "Explorers digging together with shovels",
      "An orange jeep and an explorer flying with a jetpack",
    ],
    help: "Help & legal",
    helpTitle: "Help and legal",
    pages: { support: "Support", privacy: "Privacy Policy", terms: "Terms of Use", "delete-data": "Delete your data" },
    nav: "Pages",
    email: "Email",
    follow: "Follow us",
    more: "More games",
    labels: { support: "Help", privacy: "Policy", terms: "Terms", "delete-data": "Your data" },
  },
  tr: {
    name: "Sandbots: Kum Kazma Oyunu",
    eyebrow: "Gömülü bir şehri gün ışığına çıkar",
    tagline: "Çölü elinle kaz, küçük robotlardan bir ekip kur, kumun altındaki şehri yeniden gün ışığına çıkar.",
    meta: "Rahatlatan bir kazma oyunu: çölün kumunu temizle, Raza'ya sat, küçük robotlardan bir ekip kur, arkadaşlarınla kaz ve gömülü bir şehri ortaya çıkar.",
    platforms: "iPhone, iPad ve Android için",
    soon: { app: "Yakında", play: "Yakında" },
    get: { app: "İndir", play: "İndir" },
    other: { label: "English", href: "/sandbots/", lang: "en", title: "This page in English" },
    about: "Oyun",
    aboutTitle: "Sandbots hakkında",
    description: [
      "Önce çıplak elinle, sonra kaşıkla, kepçeyle ve giderek büyüyen küreklerle kaz. Bir gecede gömülen bir şehri gün ışığına çıkar.",
      "Çöl kumunu Raza'nın hanına taşı, sat ve seninle birlikte kazan neşeli küçük robotlardan ve büyük araçlardan bir ekip kur. Zerah şehri sokak sokak yeniden ortaya çıkıyor. Uyandırdığın ilk robot Bit de kumun neden geldiğini merak ediyor.",
      "Ücretli bir oyun. İsteğe bağlı paketler yeni görünümler ya da hızlı bir başlangıç verir; hikâyenin tamamına oynayarak ulaşılır. İnternetsiz oynanır, yalnızca arkadaşlarla oynamak internet ister. 18 dilde.",
    ],
    highlights: "Öne çıkanlar",
    features: [
      { title: "Elinle kaz", body: "Çıplak elden kum tabancasına sekiz alet. Kum kazdığın yerde açılır ve öyle kalır." },
      { title: "Ekibini kur", body: "Scoopy kazar, Hoovy emer, Antbots sürü hâlinde çalışır, Ping hazine bulur, Köstebek tünel açar. Sonra kamyonlar ve dev bir kepçe gelir; sen yokken de çalışırlar." },
      { title: "Kendi hattını döşe", body: "Bantları ve hazneleri istediğin yere koy, her robotu ve aracı şehrin seçtiğin bölgesine gönder." },
      { title: "Arkadaşlarla oyna", body: "Oda koduyla aynı şehirde dört kâşife kadar. Sikke ve yükseltmeler ortak. Sohbet yok, yalnızca sevimli hareketler var." },
      { title: "Hikâyeyi ortaya çıkar", body: "Kumun altından evler, dükkânlar, eski araçlar ve tapınaklar çıkar. Müzeyi doldur, Büyük Kum Saati'ne ne olduğunu öğren." },
      { title: "Rahatlamak için", body: "Süre yok, kaybetmek yok. Gündüz geceye döner, kum fırtınaları geçer, kum seni hep bekler." },
    ],
    screens: "Ekran görüntüleri",
    screensLabel: "Sandbots ekran görüntüleri, yatay kaydır",
    alts: [
      "Kum tepelerinde kazan bir kâşif; kumun altında gömülü şehir",
      "Kaşıktan kum tabancasına yan yana kazma aletleri",
      "Kum temizleyen küçük robotlar ve büyük bir kazıcı",
      "Kumu hazneden kamyona taşıyan bir bant",
      "Bir telefonun üstünde duran kayıp şehir ve büyük kum saati",
      "Müze penceresinin önünde kumdan çıkan hazineler",
      "Küreklerle birlikte kazan kâşifler",
      "Turuncu bir cip ve sırt roketiyle uçan bir kâşif",
    ],
    help: "Yardım ve yasal",
    helpTitle: "Yardım ve yasal bilgiler",
    pages: { support: "Destek", privacy: "Gizlilik Politikası", terms: "Kullanım Koşulları", "delete-data": "Verilerini sil" },
    nav: "Sayfalar",
    email: "E-posta",
    follow: "Bizi takip et",
    more: "Diğer oyunlar",
    labels: { support: "Yardım", privacy: "Politika", terms: "Koşullar", "delete-data": "Verilerin" },
  },
} as const;
