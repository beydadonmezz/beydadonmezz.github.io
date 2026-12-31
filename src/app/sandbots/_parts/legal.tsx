// Written by tools/web/build_pages.py of the Sandbots repo: edit the texts there, never here.
import type { LegalDoc } from "@/data/types";
import type { Lang } from "./content";

export type LegalKey = "support" | "privacy" | "terms" | "delete-data";

export const legal: Record<Lang, Record<LegalKey, { description: string; doc: LegalDoc }>> = {
  en: {
    "support": {
      description: "Help with Sandbots: Sand Digging Game: saving, moving to a new device, purchases and contact.",
      doc: {
        title: "Support",
        intro: <>{"Write to us at "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{". We answer within a few days. Please tell us your device and what happened; for a purchase, the order number from Apple or Google helps."}</>,
        sections: [
          {
            heading: "Common questions",
            body: [
            ],
            subsections: [
              {
                heading: "Where is my game saved?",
                body: [
                  <>{"On your device. If you are signed in to Game Center (iPhone, iPad) or Google Play Games (Android), the game also keeps a copy there, so you can carry on on another device signed in to the same account. Without one of them, the game tells you once that your progress stays on this device only."}</>,
                ],
              },
              {
                heading: "How do I continue on a new phone or tablet?",
                id: "new-device",
                body: [
                  <>{"Sign in to the same Game Center or Google Play Games account on the new device and open Sandbots: it finds your saved game. Then tap "}<span className="font-medium text-fg">{"Restore purchases"}</span>{" in the Store tab to bring back packs you bought."}</>,
                ],
              },
              {
                heading: "A pack I bought is missing",
                body: [
                  <>{"Open the Store tab and tap "}<span className="font-medium text-fg">{"Restore purchases"}</span>{", signed in to the same Apple ID or Google account you bought with. If it is still missing, write to us with the order number from your Apple or Google receipt."}</>,
                ],
              },
              {
                heading: "How do I get a refund?",
                body: [
                  <>{"Purchases are made with Apple or Google, so refunds are handled by them: on iPhone and iPad at "}<a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer" className="legal-link">{"reportaproblem.apple.com"}</a>{", on Android in your Google Play order history."}</>,
                ],
              },
              {
                heading: "How do I play with friends?",
                id: "friends",
                body: [
                  <>{"Open Settings → "}<span className="font-medium text-fg">{"Play with friends"}</span>{". One player taps "}<span className="font-medium text-fg">{"Host a game"}</span>{" and tells the others the room code; they tap "}<span className="font-medium text-fg">{"Join a friend"}</span>{" and type it. Up to four can dig in the host's city, on iPhone, iPad and Android together. Everyone needs the internet and the same version of the game. In child mode a grown-up opens it once."}</>,
                ],
              },
              {
                heading: "Are there ads?",
                body: [
                  <>{"No. Sandbots is a paid game and shows no ads."}</>,
                ],
              },
              {
                heading: "Can children play?",
                body: [
                  <>{"Yes. The game asks once, optionally, for a year of birth. Without an answer, or for a younger child, it plays in child mode: buying a pack or playing with friends first needs a small grown-up check, the game is saved on the device only, and it never asks for a rating. See the "}<a href="/sandbots/privacy/#children" className="legal-link">{"Privacy Policy"}</a>{"."}</>,
                ],
              },
              {
                heading: "How do I start over?",
                body: [
                  <>{"Delete the cloud copy in Game Center or Google Play Games, then delete and reinstall the app. See "}<a href="/sandbots/delete-data/" className="legal-link">{"Delete your data"}</a>{". Packs you bought come back with Restore purchases."}</>,
                ],
              },
            ],
          },
        ],
      },
    },
    "privacy": {
      description: "How Sandbots: Sand Digging Game handles your data: no sign-up, no ads, no tracking.",
      doc: {
        title: "Privacy Policy",
        updated: "31 December 2026",
        intro: <>{"This policy covers Sandbots: Sand Digging Game for iPhone and iPad (App Store) and for Android (Google Play), and this website."}</>,
        summary: {
          heading: "The short version",
          items: [
            <>{"No sign-up: we never ask for your name, email address or a password."}</>,
            <>{"No ads and no tracking across other apps. Players 13 or older are asked once whether the game may count how it is played; without a yes it does not. Children never get these statistics."}</>,
            <>{"Once a day the game only tells our server that it was opened, without saying who you are."}</>,
            <>{"Your game is saved on your device. With Game Center or Google Play Games, a copy is kept in your Apple or Google account so you can continue on another device. We cannot read it."}</>,
            <>{"Purchases are made with Apple or Google. RevenueCat keeps a record of them for us under a random ID, so they can be restored."}</>,
            <>{"Playing with friends is optional. While you play together, our own server passes the game between your devices. There are no names and no chat."}</>,
            <>{"Children can play. A year of birth is optional and only switches child mode on or off; the year itself is not kept."}</>,
          ],
        },
        sections: [
          {
            heading: "1. Who we are",
            id: "who",
            body: [
              <>{"Sandbots is made by BEYDANUR DONMEZ (Beydanur Dönmez), an individual developer in Turkey (\"we\"). We are the data controller under the GDPR and the veri sorumlusu under Turkey's KVKK. Contact: "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{"."}</>,
            ],
          },
          {
            heading: "2. What stays on your device",
            id: "device",
            body: [
              <>{"The game saves your progress (zones, coins, crystals, robots, tools, museum finds, story), your settings (language, sound, music, vibration), the packs you own, whether child mode is on, your explorer's look and a random ID for playing with friends, in the app's private storage. The save file is encrypted. Deleting the app deletes it."}</>,
            ],
          },
          {
            heading: "3. Game Center and Google Play Games",
            id: "cloud",
            body: [
              <>{"If you are signed in and child mode is off, the game uses Apple Game Center (iPhone, iPad) or Google Play Games (Android) to keep a copy of your save game and to show achievements. Apple and Google store this under your account and their own privacy policies ("}<a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className="legal-link">{"Apple"}</a>{", "}<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="legal-link">{"Google"}</a>{"). We do not receive your account details. You can turn these services off in your device or Play Games settings; the game then saves on the device only."}</>,
            ],
          },
          {
            heading: "4. In-app purchases and RevenueCat",
            id: "purchases",
            body: [
              <>{"The game itself and its optional packs are bought through Apple or Google. We never see your payment details. To check purchases and restore them on another device, the game uses RevenueCat (RevenueCat, Inc., USA), which works for us on our instructions. The game connects to it when it starts, to show store prices and find packs you own, and when you buy or restore something. RevenueCat receives a random app user ID created by the game, the products bought with their dates, prices, currency and transaction IDs, the store country, and basic device information (device model, system version, app version, IP address used to connect). It is not used for ads or sold. See "}<a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer" className="legal-link">{"RevenueCat's privacy policy"}</a>{"."}</>,
            ],
          },
          {
            heading: "5. Playing with friends",
            id: "friends",
            body: [
              <>{"This starts only when you host a game or type a friend's room code in Settings → Play with friends. While you play together, the devices exchange the game itself through our own server: the room code, a random ID the game made for your device, the look you picked, where your explorer is and what it does (digging, driving, gestures), the sand, robots, belts, coins and upgrades of the shared city. There are no names, no chat, no voice, no friend lists and no way to be found by strangers: only someone with your code can join."}</>,
              <>{"The server passes these messages on and does not store them. A room exists only in its memory and is gone when the host ends the game, or a few minutes after the host's connection is lost. As with any internet connection, the server sees your IP address; it may appear in security logs kept for a short time. It is not used to work out who you are. The host's saved game remembers the random ID of friends who joined, so they find their tools there next time."}</>,
              <>{"The server is ours, rented from Contabo GmbH (Germany) and located in the European Union."}</>,
            ],
          },
          {
            heading: "6. What the game does not do",
            id: "none",
            body: [
              <>{"The game shows no ads, does not use your device's advertising ID, does not follow you across other apps, does not read your contacts, photos, location or microphone, and has no chat."}</>,
            ],
          },
          {
            heading: "Statistics, install source and crash reports",
            id: "statistics",
            body: [
              <>{"Apart from the daily open count and the small corrections below, none of this ever runs in child mode or before the age question is answered."}</>,
              <><span className="font-medium text-fg">{"Only if you say yes"}</span>{" (the game asks once; change it any time in Settings → Game statistics): "}<span className="font-medium text-fg">{"PostHog"}</span>{" (EU servers) receives which goals, robots, tools and finds you reach, how long and how smoothly the game runs, language, game version and phone type (iPhone/iPad or Android), under a random ID made for this. No name, no profile, no place. "}<span className="font-medium text-fg">{"AppsFlyer"}</span>{" (AppsFlyer Ltd., Israel) tells us which link or advert the game was installed from, and gets a few milestones; it receives its own install ID, on Apple devices the ID Apple gives our apps, the device model, system version, and IP address, from which it works out a rough area (never an exact place). If you say yes, these two also learn of your purchases under those IDs (the game tells PostHog, RevenueCat tells AppsFlyer). If you later say no, sending stops and our random ID is deleted from the device."}</>,
              <><span className="font-medium text-fg">{"Sentry"}</span>{" (EU servers) receives a report when the game crashes or fails: the error, where in the code it happened, device model, system and game version. No name, no picture of the screen. The IP address is used for the connection and not kept."}</>,
              <><span className="font-medium text-fg">{"Daily open count."}</span>{" From version 1.0.0 your phone tells our server once a day only that the game was opened, whether it is an iPhone or an Android phone, the version and the number of days since the first open; who you are is not sent. This count does not depend on your statistics choice or on child mode. Your phone remembers only the first and the last counted day. As with any internet connection our server (section 5) sees your IP address; the count does not keep it."}</>,
              <><span className="font-medium text-fg">{"Small corrections."}</span>{" When it starts, the game looks on this website for a small file with corrected texts and numbers. This is a plain download for everyone; it sends nothing about you (GitHub, which hosts the site, sees the IP address, see \"This website\")."}</>,
            ],
          },
          {
            heading: "7. Ratings and notifications",
            id: "rating",
            body: [
              <>{"The occasional rating request (never in child mode) uses Apple's or Google's own screen and sends nothing to us. If you allow notifications, reminders are created on your device; nothing is sent to us."}</>,
            ],
          },
          {
            heading: "8. Children",
            id: "children",
            body: [
              <>{"Sandbots is made for everyone, children included. Once, the game asks for a year of birth; you can skip it. The answer only decides whether child mode is on: for players younger than the digital age of consent in their country (13 to 16), or without an answer. The device keeps that one setting, not the year, and it is not sent anywhere. In child mode buying a pack and opening \"Play with friends\" first need a grown-up check, there is no Game Center or Google Play Games sign-in, and the game never asks for a rating. We do not knowingly collect personal information from children. Statistics, install source and crash reports are never on for children. Data leaves the device only for the store connection to RevenueCat (section 4), while playing with friends (section 5) and for the daily open count and the plain download of corrections (section 6)."}</>,
            ],
          },
          {
            heading: "9. Keeping and deleting data",
            id: "keeping",
            body: [
              <>{"Device data stays until you delete the app. The cloud copy stays in your Game Center or Google Play Games account until you delete it there. RevenueCat keeps purchase records as long as needed to restore purchases and for our legal (tax and accounting) duties. Statistics are kept for up to one year, crash reports for up to 90 days. Games with friends are not kept on our server. The daily open count is kept only as totals, with nothing about a single phone. See "}<a href="/sandbots/delete-data/" className="legal-link">{"Delete your data"}</a>{"."}</>,
            ],
          },
          {
            heading: "10. Legal bases",
            id: "bases",
            body: [
              <>{"We process purchase records to provide what you bought (contract) and to meet legal duties; game messages between friends are passed on because you asked to play together (contract), and security logs are kept to protect the server (legitimate interest); the cloud copy is kept because you chose to sign in to Game Center or Google Play Games. Statistics and the install source rest on your consent, which you can withdraw in Settings; crash reports on our legitimate interest in a game that works; the daily open count on our legitimate interest in knowing on how many phones the game is used."}</>,
            ],
          },
          {
            heading: "11. Your rights",
            id: "rights",
            body: [
              <>{"Depending on where you live (for example under the GDPR, the UK GDPR, KVKK or US state laws) you can ask to access, correct, delete or move your data, object to or limit its use, and complain to your data protection authority. Write to "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{"; we answer within 30 days."}</>,
            ],
          },
          {
            heading: "12. International transfers and security",
            id: "transfers",
            body: [
              <>{"RevenueCat processes data in the USA under the EU Standard Contractual Clauses. PostHog and Sentry keep our data in the European Union; AppsFlyer works from Israel, which the EU recognises as protecting data adequately, and in the EU. Playing with friends goes through a server in the European Union, so data from other countries is processed there while you play. Data is sent encrypted (TLS), and the save file on the device is encrypted."}</>,
            ],
          },
          {
            heading: "13. This website",
            id: "website",
            body: [
              <>{"This site is hosted by GitHub Pages. It sets no cookies, uses no analytics and loads nothing from other sites. If you switch between the light and dark theme, your browser remembers that choice on your device; it is not sent anywhere. GitHub may log visitors' IP addresses for security ("}<a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer" className="legal-link">{"GitHub's privacy statement"}</a>{")."}</>,
            ],
          },
          {
            heading: "14. Changes",
            id: "changes",
            body: [
              <>{"If this policy changes, we update this page and its date. Important changes are also mentioned in the app's update notes."}</>,
            ],
          },
        ],
      },
    },
    "terms": {
      description: "Terms of Use for Sandbots: Sand Digging Game: the licence, in-app items and purchases.",
      doc: {
        title: "Terms of Use",
        updated: "31 December 2026",
        summary: {
          heading: "The short version",
          items: [
            <>{"Enjoy Sandbots for your own personal fun. Please don't hack, copy or resell it."}</>,
            <>{"Coins, crystals, dust and in-game items are part of the game and have no real-world money value."}</>,
            <>{"Packs are bought from Apple or Google; their refund rules apply."}</>,
            <>{"Turkish law applies, without taking away the consumer rights you have where you live."}</>,
          ],
        },
        sections: [
          {
            heading: "1. Agreement",
            id: "agreement",
            body: [
              <>{"These terms apply between you and BEYDANUR DONMEZ (\"we\") when you use Sandbots: Sand Digging Game. Apple's and Google's store terms also apply; for the App Store version, Apple's standard licence (EULA) is part of these terms."}</>,
            ],
          },
          {
            heading: "2. Licence",
            id: "licence",
            body: [
              <>{"We give you a personal, non-transferable licence to play the game on devices you own or control. You may not copy, modify, reverse engineer, cheat with modified versions, or use the game or its art, music and story commercially."}</>,
            ],
          },
          {
            heading: "3. Virtual items",
            id: "items",
            body: [
              <>{"Coins, crystals, dust, robots, tools and looks are a licence to use game content, not property, and cannot be exchanged for money. We may rebalance them in updates."}</>,
            ],
          },
          {
            heading: "4. Purchases",
            id: "purchases",
            body: [
              <>{"The game and its packs are sold by Apple or Google, which also handle payments and refunds. Packs that unlock something for good can be restored with Restore purchases on the same store account; crystal packs are used up when you spend them. Prices are shown in the store before you buy."}</>,
            ],
          },
          {
            heading: "5. Your progress",
            id: "progress",
            body: [
              <>{"Progress is saved on your device and, if you choose, in Game Center or Google Play Games. We are not responsible for progress lost when the app is deleted without a cloud copy."}</>,
            ],
          },
          {
            heading: "6. Playing with friends",
            id: "friends",
            body: [
              <>{"Share a room code only with people you know. Playing together needs the internet and our server; it can be unavailable at times, and we may change or end it. The rest of the game does not need it."}</>,
            ],
          },
          {
            heading: "7. Updates and availability",
            id: "changes",
            body: [
              <>{"We may update, change or stop the game. If a pack you bought stops working through our fault, contact us."}</>,
            ],
          },
          {
            heading: "8. Liability",
            id: "liability",
            body: [
              <>{"The game is provided as it is, as far as the law allows. Nothing here limits liability that cannot be limited by law, or your statutory consumer rights."}</>,
            ],
          },
          {
            heading: "9. Law",
            id: "law",
            body: [
              <>{"Turkish law applies. If you are a consumer, you keep the protection of the mandatory laws of the country where you live, and you may go to the courts there."}</>,
            ],
          },
          {
            heading: "10. Contact",
            id: "contact",
            body: [
              <><a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a></>,
            ],
          },
        ],
      },
    },
    "delete-data": {
      description: "How to delete your Sandbots: Sand Digging Game data, with or without the app.",
      doc: {
        title: "Delete your Sandbots data",
        updated: "31 December 2026",
        summary: {
          heading: "At a glance",
          items: [
            <>{"Sandbots has no account with us: no sign-up, no email, no password."}</>,
            <>{"Game on the device: delete the app."}</>,
            <>{"Cloud copy: delete it in Game Center or Google Play Games (below)."}</>,
            <>{"Purchase records at RevenueCat: email "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{" with the order number from your Apple or Google receipt. We delete them within 30 days, except what tax law requires us to keep."}</>,
          ],
        },
        sections: [
          {
            heading: "1. On your device",
            body: [
              <>{"Delete the app. This removes the save file and settings at once."}</>,
            ],
          },
          {
            heading: "2. The cloud copy",
            body: [
              <><span className="font-medium text-fg">{"Android:"}</span>{" open Google Play Games → Settings → Delete Play Games account & data, or delete only Sandbots' data under the game's entry. "}<span className="font-medium text-fg">{"iPhone and iPad:"}</span>{" Game Center keeps the saved game in your iCloud; delete it in Settings → [your name] → iCloud → Manage Storage → Sandbots."}</>,
            ],
          },
          {
            heading: "3. Purchase records",
            body: [
              <>{"Write to "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{" with the order number (Apple: from reportaproblem.apple.com; Google: from your Play order history). After deletion, Restore purchases still works through Apple or Google, but the record is created again when you use it."}</>,
            ],
          },
          {
            heading: "4. Games with friends",
            body: [
              <>{"Nothing to delete: our server does not keep them. The random ID used for them is removed with the app."}</>,
            ],
          },
        ],
      },
    },
  },
  tr: {
    "support": {
      description: "Sandbots: Kum Kazma Oyunu için yardım: kayıt, yeni cihaza geçiş, satın almalar ve iletişim.",
      doc: {
        title: "Destek",
        intro: <>{"Bize "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{" adresinden yaz. Birkaç gün içinde yanıt veririz. Cihazını ve ne olduğunu yaz; satın almayla ilgiliyse Apple ya da Google sipariş numarası işimizi kolaylaştırır."}</>,
        sections: [
          {
            heading: "Sık sorulanlar",
            body: [
            ],
            subsections: [
              {
                heading: "Oyunum nereye kaydediliyor?",
                body: [
                  <>{"Cihazına. Game Center'a (iPhone, iPad) ya da Google Play Games'e (Android) girişliysen oyun bir kopyasını orada da tutar; aynı hesapla girdiğin başka cihazda kaldığın yerden devam edersin. İkisi de yoksa oyun bir kez, ilerlemenin yalnızca bu cihazda kaldığını söyler."}</>,
                ],
              },
              {
                heading: "Yeni telefona ya da tablete nasıl geçerim?",
                id: "new-device",
                body: [
                  <>{"Yeni cihazda aynı Game Center ya da Google Play Games hesabına gir ve Sandbots'u aç: kaydını bulur. Sonra satın aldığın paketler için Mağaza sekmesinde "}<span className="font-medium text-fg">{"Satın alımları geri yükle"}</span>{"'ye dokun."}</>,
                ],
              },
              {
                heading: "Aldığım paket görünmüyor",
                body: [
                  <>{"Mağaza sekmesinde, satın aldığın Apple Kimliği ya da Google hesabıyla girişliyken "}<span className="font-medium text-fg">{"Satın alımları geri yükle"}</span>{"'ye dokun. Hâlâ yoksa Apple ya da Google makbuzundaki sipariş numarasıyla bize yaz."}</>,
                ],
              },
              {
                heading: "Para iadesi nasıl alırım?",
                body: [
                  <>{"Satın almalar Apple ya da Google üzerinden yapıldığı için iadeyi onlar yapar: iPhone ve iPad'de "}<a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer" className="legal-link">{"reportaproblem.apple.com"}</a>{", Android'de Google Play sipariş geçmişin."}</>,
                ],
              },
              {
                heading: "Arkadaşlarımla nasıl oynarım?",
                id: "friends",
                body: [
                  <>{"Ayarlar → "}<span className="font-medium text-fg">{"Arkadaşlarla oyna"}</span>{"'yı aç. Bir oyuncu "}<span className="font-medium text-fg">{"Oyun aç"}</span>{"'a dokunup oda kodunu ötekilere söyler; onlar "}<span className="font-medium text-fg">{"Arkadaşına katıl"}</span>{"'a dokunup kodu yazar. Ev sahibinin şehrinde dört kişiye kadar birlikte kazabilirsiniz; iPhone, iPad ve Android birlikte oynar. Herkesin internete ve oyunun aynı sürümüne ihtiyacı vardır. Çocuk modunda bunu bir kez bir yetişkin açar."}</>,
                ],
              },
              {
                heading: "Reklam var mı?",
                body: [
                  <>{"Hayır. Sandbots ücretli bir oyundur ve reklam göstermez."}</>,
                ],
              },
              {
                heading: "Çocuklar oynayabilir mi?",
                body: [
                  <>{"Evet. Oyun bir kez, isteğe bağlı olarak doğum yılını sorar. Yanıt yoksa ya da oyuncu küçük bir çocuksa çocuk modunda oynanır: paket almak ve arkadaşlarla oynamak önce küçük bir yetişkin kontrolü ister, oyun yalnızca cihaza kaydedilir ve hiç puan istemez. "}<a href="/sandbots/tr/privacy/#children" className="legal-link">{"Gizlilik Politikası"}</a>{"'na bak."}</>,
                ],
              },
              {
                heading: "Baştan nasıl başlarım?",
                body: [
                  <>{"Buluttaki kopyayı Game Center ya da Google Play Games'ten sil, sonra uygulamayı silip yeniden yükle. "}<a href="/sandbots/tr/delete-data/" className="legal-link">{"Verilerini sil"}</a>{" sayfasına bak. Aldığın paketler Satın alımları geri yükle ile geri gelir."}</>,
                ],
              },
            ],
          },
        ],
      },
    },
    "privacy": {
      description: "Sandbots: Kum Kazma Oyunu verilerini nasıl işler: üyelik yok, reklam yok, takip yok.",
      doc: {
        title: "Gizlilik Politikası",
        updated: "31 Aralık 2026",
        intro: <>{"Bu politika iPhone ve iPad (App Store) ile Android (Google Play) için Sandbots oyununu ve bu web sitesini kapsar."}</>,
        summary: {
          heading: "Kısaca",
          items: [
            <>{"Üyelik yok: adını, e-posta adresini ya da bir şifre asla sormayız."}</>,
            <>{"Reklam ve başka uygulamalarda takip yok. 13 yaş ve üstü oyunculara, oyunun nasıl oynandığını sayabilir miyiz diye bir kez sorulur; evet denmezse sayılmaz. Bu istatistikler çocuklarda hiç açılmaz."}</>,
            <>{"Oyun günde bir kez sunucumuza yalnızca açıldığını bildirir; kim olduğunu söylemez."}</>,
            <>{"Oyunun cihazına kaydedilir. Game Center ya da Google Play Games ile bir kopyası Apple veya Google hesabında tutulur; başka cihazda devam edebilirsin. Biz bu kopyayı okuyamayız."}</>,
            <>{"Satın almalar Apple ya da Google ile yapılır. RevenueCat, geri yüklenebilmeleri için bunların kaydını bizim adımıza rastgele bir kimlikle tutar."}</>,
            <>{"Arkadaşlarla oynamak isteğe bağlıdır. Birlikte oynarken oyunu cihazlarınız arasında kendi sunucumuz iletir. İsim ve sohbet yoktur."}</>,
            <>{"Çocuklar oynayabilir. Doğum yılı isteğe bağlıdır ve yalnızca çocuk modunu açıp kapatır; yılın kendisi saklanmaz."}</>,
          ],
        },
        sections: [
          {
            heading: "1. Biz kimiz",
            id: "who",
            body: [
              <>{"Sandbots'u Türkiye'de bireysel geliştirici BEYDANUR DONMEZ (Beydanur Dönmez) (\"biz\") yapar. KVKK kapsamında veri sorumlusu ve GDPR kapsamında data controller biziz. İletişim: "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{"."}</>,
            ],
          },
          {
            heading: "2. Cihazında kalanlar",
            id: "device",
            body: [
              <>{"Oyun ilerlemeni (bölgeler, Sikke, Kristal, robotlar, aletler, müze buluntuları, hikâye), ayarlarını (dil, ses, müzik, titreşim), sahip olduğun paketleri, çocuk modunun açık olup olmadığını, karakterinin görünümünü ve arkadaşlarla oynamak için rastgele bir kimliği uygulamanın özel alanına kaydeder. Kayıt dosyası şifrelidir. Uygulamayı silmek onu da siler."}</>,
            ],
          },
          {
            heading: "3. Game Center ve Google Play Games",
            id: "cloud",
            body: [
              <>{"Girişliysen ve çocuk modu kapalıysa oyun, kaydının bir kopyasını tutmak ve başarımları göstermek için Apple Game Center'ı (iPhone, iPad) ya da Google Play Games'i (Android) kullanır. Apple ve Google bunu senin hesabında, kendi gizlilik politikalarına göre saklar ("}<a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" className="legal-link">{"Apple"}</a>{", "}<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="legal-link">{"Google"}</a>{"). Hesap bilgilerin bize gelmez. Bu hizmetleri cihaz ya da Play Games ayarlarından kapatabilirsin; oyun o zaman yalnızca cihaza kaydeder."}</>,
            ],
          },
          {
            heading: "4. Uygulama içi satın almalar ve RevenueCat",
            id: "purchases",
            body: [
              <>{"Oyun ve isteğe bağlı paketleri Apple ya da Google üzerinden satın alınır. Ödeme bilgilerini asla görmeyiz. Satın almaları doğrulamak ve başka cihazda geri yüklemek için oyun, bizim talimatımızla çalışan RevenueCat'i (RevenueCat, Inc., ABD) kullanır. Oyun ona açılırken, mağaza fiyatlarını göstermek ve sahip olduğun paketleri bulmak için, bir de satın alma ya da geri yükleme sırasında bağlanır. RevenueCat; oyunun oluşturduğu rastgele bir kullanıcı kimliğini, alınan ürünleri ve tarihlerini, fiyat, para birimi ve işlem numaralarını, mağaza ülkesini ve temel cihaz bilgilerini (model, sistem sürümü, uygulama sürümü, bağlantı için kullanılan IP adresi) alır. Bunlar reklam için kullanılmaz ve satılmaz. "}<a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer" className="legal-link">{"RevenueCat gizlilik politikası"}</a>{"."}</>,
            ],
          },
          {
            heading: "5. Arkadaşlarla oynamak",
            id: "friends",
            body: [
              <>{"Bu yalnızca Ayarlar → Arkadaşlarla oyna bölümünde bir oyun açtığında ya da arkadaşının oda kodunu yazdığında başlar. Birlikte oynarken cihazlar oyunun kendisini bizim sunucumuz üzerinden paylaşır: oda kodu, oyunun cihazın için oluşturduğu rastgele bir kimlik, seçtiğin görünüm, karakterinin nerede olduğu ve ne yaptığı (kazma, sürüş, hareketler), ortak şehrin kumu, robotları, bantları, Sikkesi ve yükseltmeleri. İsim, sohbet, ses, arkadaş listesi yoktur ve yabancılar seni bulamaz: yalnızca kodunu bilen biri katılabilir."}</>,
              <>{"Sunucu bu mesajları iletir, saklamaz. Oda yalnızca sunucunun belleğinde durur; ev sahibi oyunu bitirince ya da bağlantısı koptuktan birkaç dakika sonra silinir. Her internet bağlantısında olduğu gibi sunucu IP adresini görür; bu adres kısa süre tutulan güvenlik kayıtlarında yer alabilir. Kim olduğunu bulmak için kullanılmaz. Ev sahibinin kaydı, katılan arkadaşların rastgele kimliğini hatırlar; böylece bir dahaki sefere aletlerini orada bulurlar."}</>,
              <>{"Sunucu bize aittir; Contabo GmbH'den (Almanya) kiralanmıştır ve Avrupa Birliği'ndedir."}</>,
            ],
          },
          {
            heading: "6. Oyunun yapmadıkları",
            id: "none",
            body: [
              <>{"Oyun reklam göstermez, cihazının reklam kimliğini kullanmaz, seni başka uygulamalarda izlemez; rehberini, fotoğraflarını, konumunu ya da mikrofonunu okumaz; sohbet yoktur."}</>,
            ],
          },
          {
            heading: "İstatistik, indirme kaynağı ve çökme raporları",
            id: "statistics",
            body: [
              <>{"Aşağıdaki günlük açılış sayısı ve küçük düzeltmeler dışında bunların hiçbiri çocuk modunda ya da yaş sorusu yanıtlanmadan çalışmaz."}</>,
              <><span className="font-medium text-fg">{"Yalnızca evet dersen"}</span>{" (oyun bir kez sorar; Ayarlar → Oyun istatistikleri'nden istediğin zaman değiştirebilirsin): "}<span className="font-medium text-fg">{"PostHog"}</span>{" (AB sunucuları) hangi hedeflere, robotlara, aletlere ve buluntulara ulaştığını, oyunun ne kadar süre ve ne kadar akıcı çalıştığını, dili, oyun sürümünü ve telefon türünü (iPhone/iPad ya da Android) bunun için oluşturulan rastgele bir kimlikle alır. Ad, profil ve konum yoktur. "}<span className="font-medium text-fg">{"AppsFlyer"}</span>{" (AppsFlyer Ltd., İsrail) oyunun hangi bağlantıdan ya da reklamdan indirildiğini söyler ve birkaç kilometre taşını alır; kendi kurulum kimliğini, Apple cihazlarında Apple'ın uygulamalarımıza verdiği kimliği, cihaz modelini, sistem sürümünü ve IP adresini alır; IP adresinden yalnızca yaklaşık bölgeyi çıkarır, tam konumu değil. Evet dersen satın almaların da bu kimliklerle bu ikisine bildirilir (PostHog'a oyun, AppsFlyer'a RevenueCat iletir). Sonradan hayır dersen gönderim durur ve rastgele kimliğimiz cihazdan silinir."}</>,
              <><span className="font-medium text-fg">{"Sentry"}</span>{" (AB sunucuları) oyun çöktüğünde ya da hata verdiğinde bir rapor alır: hata, kodun neresinde olduğu, cihaz modeli, sistem ve oyun sürümü. Ad ve ekran görüntüsü yoktur. IP adresi bağlantı için kullanılır, saklanmaz."}</>,
              <><span className="font-medium text-fg">{"Günlük açılış sayısı."}</span>{" 1.0.0 sürümünden itibaren telefonun günde bir kez sunucumuza yalnızca oyunun açıldığını, iPhone mu Android mi olduğunu, sürümünü ve ilk açılıştan bu yana geçen günü bildirir; kim olduğun gönderilmez. Bu sayım istatistik seçimine ya da çocuk moduna bağlı değildir. Telefonun yalnızca ilk ve son sayılan günü hatırlar. Her internet bağlantısında olduğu gibi sunucumuz (5. bölüm) IP adresini görür; sayım onu saklamaz."}</>,
              <><span className="font-medium text-fg">{"Küçük düzeltmeler."}</span>{" Oyun açılırken bu web sitesinde düzeltilmiş metin ve sayılar içeren küçük bir dosya arar. Bu herkes için düz bir indirmedir ve senin hakkında bir şey göndermez (siteyi barındıran GitHub IP adresini görür, \"Bu web sitesi\" bölümüne bak)."}</>,
            ],
          },
          {
            heading: "7. Puanlama ve bildirimler",
            id: "rating",
            body: [
              <>{"Ara sıra çıkan puanlama isteği (çocuk modunda hiç çıkmaz) Apple'ın ya da Google'ın kendi ekranını kullanır ve bize bir şey göndermez. Bildirimlere izin verirsen hatırlatmalar cihazında oluşturulur; bize bir şey gelmez."}</>,
            ],
          },
          {
            heading: "8. Çocuklar",
            id: "children",
            body: [
              <>{"Sandbots çocuklar dahil herkes için yapıldı. Oyun bir kez doğum yılı sorar; atlanabilir. Yanıt yalnızca çocuk modunun açık olup olmadığını belirler: ülkesindeki dijital rıza yaşından (13 ile 16 arası) küçük olanlarda ya da yanıt yoksa açıktır. Cihazda yılın kendisi değil yalnızca bu ayar tutulur ve hiçbir yere gönderilmez. Çocuk modunda paket almak ve \"Arkadaşlarla oyna\"yı açmak önce yetişkin kontrolü ister, Game Center ya da Google Play Games girişi yapılmaz ve oyun hiç puan istemez. Çocuklardan bilerek kişisel bilgi toplamayız. İstatistik, indirme kaynağı ve çökme raporları çocuklarda hiç açık değildir. Cihazdan yalnızca mağaza için RevenueCat bağlantısında (4. bölüm), arkadaşlarla oynarken (5. bölüm) ve günlük açılış sayısı ile düzeltmelerin düz indirilmesinde (6. bölüm) veri çıkar."}</>,
            ],
          },
          {
            heading: "9. Saklama ve silme",
            id: "keeping",
            body: [
              <>{"Cihazdaki veriler uygulamayı silene kadar kalır. Buluttaki kopya, oradan silene kadar Game Center ya da Google Play Games hesabında kalır. RevenueCat satın alma kayıtlarını, geri yükleme için ve yasal (vergi, muhasebe) yükümlülüklerimiz için gerektiği kadar tutar. İstatistikler en çok bir yıl, çökme raporları en çok 90 gün tutulur. Arkadaşlarla oynanan oyunlar sunucumuzda tutulmaz. Günlük açılış sayısı yalnızca toplam olarak tutulur, tek bir telefona ait bir bilgi içermez. "}<a href="/sandbots/tr/delete-data/" className="legal-link">{"Verilerini sil"}</a>{" sayfasına bak."}</>,
            ],
          },
          {
            heading: "10. Hukuki sebepler",
            id: "bases",
            body: [
              <>{"Satın alma kayıtlarını, satın aldığını sana sağlamak (sözleşme) ve yasal yükümlülükler için işleriz; arkadaşlar arasındaki oyun mesajlarını birlikte oynamak istediğin için (sözleşme) iletir, güvenlik kayıtlarını sunucuyu korumak için (meşru menfaat) tutarız; buluttaki kopya, Game Center ya da Google Play Games'e girmeyi sen seçtiğin için tutulur. İstatistik ve indirme kaynağı, Ayarlar'dan geri alabileceğin açık rızana; çökme raporları oyunun düzgün çalışmasındaki, günlük açılış sayısı ise oyunun kaç telefonda kullanıldığını bilmedeki meşru menfaatimize dayanır."}</>,
            ],
          },
          {
            heading: "11. Hakların",
            id: "rights",
            body: [
              <>{"Yaşadığın yere göre (ör. KVKK, GDPR, UK GDPR ya da ABD eyalet yasaları) verilerine erişmeyi, düzeltilmesini, silinmesini ya da aktarılmasını isteyebilir, işlenmesine itiraz edebilir ve veri koruma kurumuna şikâyette bulunabilirsin. "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{" adresine yaz; 30 gün içinde yanıt veririz."}</>,
            ],
          },
          {
            heading: "12. Yurt dışına aktarım ve güvenlik",
            id: "transfers",
            body: [
              <>{"RevenueCat verileri ABD'de, AB Standart Sözleşme Maddeleri ile işler. PostHog ve Sentry verilerimizi Avrupa Birliği'nde tutar; AppsFlyer, AB'nin veri korumasını yeterli gördüğü İsrail'de ve AB'de çalışır. Arkadaşlarla oynamak Avrupa Birliği'ndeki bir sunucudan geçer; başka ülkelerden gelen veriler oynarken orada işlenir. Veriler şifreli (TLS) gönderilir ve cihazdaki kayıt dosyası şifrelidir."}</>,
            ],
          },
          {
            heading: "13. Bu web sitesi",
            id: "website",
            body: [
              <>{"Bu site GitHub Pages'te barındırılır. Çerez ya da analiz aracı kullanmaz ve başka sitelerden bir şey yüklemez. Açık ya da koyu temayı seçersen tarayıcın bu tercihi cihazında hatırlar; hiçbir yere gönderilmez. GitHub güvenlik için ziyaretçilerin IP adreslerini kaydedebilir ("}<a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer" className="legal-link">{"GitHub gizlilik bildirimi"}</a>{")."}</>,
            ],
          },
          {
            heading: "14. Değişiklikler",
            id: "changes",
            body: [
              <>{"Bu politika değişirse bu sayfayı ve tarihini güncelleriz. Önemli değişiklikler uygulamanın güncelleme notlarında da belirtilir."}</>,
            ],
          },
        ],
      },
    },
    "terms": {
      description: "Sandbots: Kum Kazma Oyunu kullanım koşulları: lisans, oyun içi öğeler ve satın almalar.",
      doc: {
        title: "Kullanım Koşulları",
        updated: "31 Aralık 2026",
        summary: {
          heading: "Kısaca",
          items: [
            <>{"Sandbots'u kendi kişisel eğlencen için oyna. Lütfen hile yapma, kopyalama ya da yeniden satma."}</>,
            <>{"Sikke, Kristal, Toz ve oyun içi öğeler oyunun parçasıdır; gerçek para değerleri yoktur."}</>,
            <>{"Paketler Apple ya da Google'dan alınır; onların iade kuralları geçerlidir."}</>,
            <>{"Türk hukuku uygulanır; yaşadığın yerdeki tüketici hakların saklıdır."}</>,
          ],
        },
        sections: [
          {
            heading: "1. Sözleşme",
            id: "agreement",
            body: [
              <>{"Bu koşullar Sandbots: Kum Kazma Oyunu'nu kullandığında seninle BEYDANUR DONMEZ (\"biz\") arasında geçerlidir. Apple'ın ve Google'ın mağaza koşulları da geçerlidir; App Store sürümü için Apple'ın standart lisansı (EULA) bu koşulların parçasıdır."}</>,
            ],
          },
          {
            heading: "2. Lisans",
            id: "licence",
            body: [
              <>{"Sana, sahip olduğun ya da kullandığın cihazlarda oyunu oynaman için kişisel, devredilemez bir lisans veririz. Oyunu kopyalayamaz, değiştiremez, tersine mühendislik yapamaz, değiştirilmiş sürümlerle hile yapamaz ya da oyunu, görsellerini, müziğini ve hikâyesini ticari olarak kullanamazsın."}</>,
            ],
          },
          {
            heading: "3. Sanal öğeler",
            id: "items",
            body: [
              <>{"Sikke, Kristal, Toz, robotlar, aletler ve görünümler oyun içeriğini kullanma lisansıdır, mülkiyet değildir ve paraya çevrilemez. Güncellemelerde dengelerini değiştirebiliriz."}</>,
            ],
          },
          {
            heading: "4. Satın almalar",
            id: "purchases",
            body: [
              <>{"Oyunu ve paketlerini Apple ya da Google satar; ödemeleri ve iadeleri de onlar yapar. Kalıcı bir şey açan paketler aynı mağaza hesabıyla Satın alımları geri yükle ile geri gelir; Kristal paketleri harcandıkça biter. Fiyatlar satın almadan önce mağazada gösterilir."}</>,
            ],
          },
          {
            heading: "5. İlerlemen",
            id: "progress",
            body: [
              <>{"İlerleme cihazına ve istersen Game Center ya da Google Play Games'e kaydedilir. Bulut kopyası olmadan uygulama silindiğinde kaybolan ilerlemeden sorumlu değiliz."}</>,
            ],
          },
          {
            heading: "6. Arkadaşlarla oynamak",
            id: "friends",
            body: [
              <>{"Oda kodunu yalnızca tanıdığın kişilerle paylaş. Birlikte oynamak internet ve sunucumuzu gerektirir; bazen kullanılamayabilir, değiştirebilir ya da sonlandırabiliriz. Oyunun geri kalanı buna ihtiyaç duymaz."}</>,
            ],
          },
          {
            heading: "7. Güncellemeler",
            id: "changes",
            body: [
              <>{"Oyunu güncelleyebilir, değiştirebilir ya da durdurabiliriz. Satın aldığın bir paket bizim hatamızla çalışmazsa bize yaz."}</>,
            ],
          },
          {
            heading: "8. Sorumluluk",
            id: "liability",
            body: [
              <>{"Oyun, yasanın izin verdiği ölçüde olduğu gibi sunulur. Bu metin, yasayla sınırlanamayan sorumluluğu ya da yasal tüketici haklarını sınırlamaz."}</>,
            ],
          },
          {
            heading: "9. Hukuk",
            id: "law",
            body: [
              <>{"Türk hukuku uygulanır. Tüketiciysen yaşadığın ülkenin emredici yasalarının korumasından yararlanır ve oradaki mahkemelere başvurabilirsin."}</>,
            ],
          },
          {
            heading: "10. İletişim",
            id: "contact",
            body: [
              <><a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a></>,
            ],
          },
        ],
      },
    },
    "delete-data": {
      description: "Sandbots: Kum Kazma Oyunu verilerini uygulamayla ya da uygulama olmadan nasıl silersin.",
      doc: {
        title: "Sandbots verilerini sil",
        updated: "31 Aralık 2026",
        summary: {
          heading: "Kısaca",
          items: [
            <>{"Sandbots'ta bizde bir hesabın yok: üyelik, e-posta ya da şifre yok."}</>,
            <>{"Cihazdaki oyun: uygulamayı sil."}</>,
            <>{"Bulut kopyası: Game Center ya da Google Play Games'ten sil (aşağıda)."}</>,
            <>{"RevenueCat'teki satın alma kayıtları: Apple ya da Google makbuzundaki sipariş numarasıyla "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{" adresine yaz. Vergi yasasının saklamamızı istedikleri dışında 30 gün içinde sileriz."}</>,
          ],
        },
        sections: [
          {
            heading: "1. Cihazında",
            body: [
              <>{"Uygulamayı sil. Bu, kayıt dosyasını ve ayarları hemen siler."}</>,
            ],
          },
          {
            heading: "2. Bulut kopyası",
            body: [
              <><span className="font-medium text-fg">{"Android:"}</span>{" Google Play Games → Ayarlar → Play Games hesabını ve verilerini sil; ya da yalnızca Sandbots'un verilerini oyunun kaydından sil. "}<span className="font-medium text-fg">{"iPhone ve iPad:"}</span>{" Game Center kaydı iCloud'unda tutar; Ayarlar → [adın] → iCloud → Depolamayı Yönet → Sandbots'tan sil."}</>,
            ],
          },
          {
            heading: "3. Satın alma kayıtları",
            body: [
              <>{"Sipariş numarasıyla (Apple: reportaproblem.apple.com; Google: Play sipariş geçmişi) "}<a href="mailto:sandbots.sandbox@outlook.com" className="legal-link">{"sandbots.sandbox@outlook.com"}</a>{" adresine yaz. Silindikten sonra Satın alımları geri yükle Apple ya da Google üzerinden yine çalışır, ama kullandığında kayıt yeniden oluşur."}</>,
            ],
          },
          {
            heading: "4. Arkadaşlarla oynanan oyunlar",
            body: [
              <>{"Silinecek bir şey yok: sunucumuz bunları tutmaz. Bunun için kullanılan rastgele kimlik uygulamayla birlikte silinir."}</>,
            ],
          },
        ],
      },
    },
  },
};
