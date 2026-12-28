import type { Game } from "./types";

/**
 * Independent iOS games. Each entry gets a landing page at /<slug>/.
 * `legal` holds the privacy/terms/support URLs submitted to App Store Connect;
 * the game page links to them (they are never copied into this repo).
 * Set `appStoreUrl` once the game is live to enable the App Store button.
 */
export const games: Game[] = [
  {
    slug: "lingrid",
    name: "LINGRID",
    subtitle: "Turkish clues, English answers",
    tagline: "Turkish clue, English answer: a crossword for learning English.",
    description: [
      "LINGRID is an arrow crossword for Turkish speakers learning English: every clue is a Turkish word, and its answer is the English translation.",
      "More than 850 puzzles across four CEFR levels from A1 to B2, and a new Daily Puzzle every day, the same for everyone.",
      "The app's menus and clues are in Turkish; the answers are in English. No account needed. Free on the App Store and Google Play.",
    ],
    features: [
      { title: "850+ puzzles, A1 to B2", body: "Find your level with a short test and start there. Move along the path, unit by unit." },
      { title: "A new puzzle every day", body: "The Daily Puzzle is the same for everyone. Solve it every day and grow your streak." },
      { title: "Your words, in your notebook", body: "The words you solve are kept with their meaning. Listen, mark the hard ones, review them with cards." },
      { title: "Stars, missions, a chest", body: "Solve without mistakes for three stars. Finish the daily missions and the chest opens." },
      { title: "Play against everyone", body: "See your place on the daily and all-time leaderboards. A nickname is optional." },
      { title: "Pick your color", body: "Five color themes, light or dark, across the whole app." },
    ],
    icon: "/games/lingrid/icon-512.webp",
    iconLarge: "/games/lingrid/icon.png",
    screenshots: [
      { src: "/games/lingrid/screen-1.webp", width: 800, height: 1738, alt: "A level puzzle mid-solve: Turkish clues, English answers" },
      { src: "/games/lingrid/screen-2.webp", width: 800, height: 1738, alt: "Home: the Daily Puzzle, missions and the puzzle path" },
      { src: "/games/lingrid/screen-3.webp", width: 800, height: 1738, alt: "A finished puzzle: three stars, diamonds and the words learned" },
      { src: "/games/lingrid/screen-4.webp", width: 800, height: 1738, alt: "Word notebook: English words, their meanings and a listen button" },
      { src: "/games/lingrid/screen-5.webp", width: 800, height: 1738, alt: "Start of the level test: 20 questions" },
      { src: "/games/lingrid/screen-6.webp", width: 800, height: 1738, alt: "The all-time leaderboard" },
      { src: "/games/lingrid/screen-7.webp", width: 800, height: 1738, alt: "Profile: streak, words, stars and badges" },
      { src: "/games/lingrid/screen-8.webp", width: 800, height: 1738, alt: "Five color themes" },
    ],
    theme: { accent: "#9d91ff", accentOnLight: "#4a3ae3", secondary: "#4a3ae3" },
    appStoreUrl: "https://apps.apple.com/app/lingrid/id6815554304",
    platforms: "iPhone and Android",
    supportEmail: "lingrid.sandbox@outlook.com",
    legal: {
      privacy: "https://beydadonmezz.github.io/lingrid/privacy",
      terms: "https://beydadonmezz.github.io/lingrid/terms",
      support: "https://beydadonmezz.github.io/lingrid/support",
      tr: {
        privacy: "https://beydadonmezz.github.io/lingrid/tr/gizlilik",
        terms: "https://beydadonmezz.github.io/lingrid/tr/kosullar",
        support: "https://beydadonmezz.github.io/lingrid/tr/destek",
      },
    },
  },
  {
    slug: "fishburg",
    name: "Fishburg: Aquarium",
    subtitle: "A fish tank to decorate",
    tagline: "A calm aquarium that keeps swimming while you're away.",
    // The page itself is static HTML (staticSite below): this text only feeds cards and metadata.
    description: [
      "Fishburg: Aquarium is a relaxing aquarium game about fish care in a real-time 3D tank. Buy fish eggs, watch them hatch and raise each fish from baby to adult.",
      "Feed them on time, wipe the glass clean with the sponge and sell grown fish for coins and XP. Then decorate your aquarium your way and visit your friends' tanks.",
      "Plays in landscape on phones and tablets.",
    ],
    features: [
      {
        title: "From egg to adult",
        body: "47 fish species that grow in real time, from fast growers ready in minutes to rare fish that take days.",
      },
      { title: "Keep them happy", body: "Feed your fish on time and wipe the glass clean with the sponge." },
      {
        title: "Decorate your way",
        body: "58 decorations and 25 plants, 9 water scenes and 16 kinds of sand. Edit Mode lets you move, rotate, flip and resize every piece.",
      },
      { title: "120 levels, up to 5 tanks", body: "Every level unlocks something new as your aquarium grows." },
      { title: "Something every day", body: "Daily tasks, a reward chest, a Daily Gift and a login calendar." },
      { title: "Friends", body: "Add friends by player ID, visit their tanks, like them and clean their glass." },
    ],
    icon: "/games/fishburg/icon-512.webp",
    iconLarge: "/games/fishburg/icon.png",
    screenshots: [],
    theme: { accent: "#ff9a3c", accentOnLight: "#a8460c", secondary: "#1e8fd8" },
    appStoreUrl: "https://apps.apple.com/app/id6816980065",
    playStoreUrl: "https://play.google.com/store/apps/details?id=app.fishburg.game",
    platforms: "For iPhone, iPad and Android",
    supportEmail: "fishburg.sandbox@outlook.com",
    // Static pages copied from the Fishburg repo's site/ folder (its site/README.md); never edit them here.
    // The old address /fishburg-site/ (its own repo) redirects to these pages and must stay published.
    staticSite: ["", "privacy", "terms", "support", "delete-account", "tr", "tr/privacy", "tr/terms", "tr/support", "tr/delete-account"],
    legal: {
      privacy: "/fishburg/privacy/",
      terms: "/fishburg/terms/",
      support: "/fishburg/support/",
      tr: {
        privacy: "/fishburg/tr/privacy/",
        terms: "/fishburg/tr/terms/",
        support: "/fishburg/tr/support/",
      },
    },
  },
  {
    slug: "bubblesway",
    name: "Bubble Sway",
    subtitle: "Glide through moving gaps",
    tagline: "Dodge, collect, and sway through a colourful underwater adventure.",
    description: [
      "Bubble Sway is a quick, one-finger arcade game about slipping through gaps.",
      "Swipe or drag left and right to steer your bubble through gaps that slide from side to side as they drift toward you. Collect bubbles, catch rare golden bubbles and dodge the spiky puffers. One touch ends the run, so every gap counts.",
      "Purchases are optional and protected by a Parent Check. No sign-up needed.",
    ],
    features: [
      {
        title: "One-finger arcade",
        body: "Swipe to steer through gaps that slide side to side, or switch on tilt control in Settings.",
      },
      { title: "Catch golden bubbles", body: "Collect bubbles, chase the rare golden ones and dodge the spiky puffers." },
      { title: "Make your bubble yours", body: "Earn Gold and spend it on new bubbles, trails and pop effects." },
      { title: "Six themes", body: "Unlock six colorful themes, from Coral Pop to Deep Space." },
      {
        title: "Rewards every day",
        body: "A seven-day Daily ladder, daily and weekly Missions, and Achievements to earn as you play.",
      },
      { title: "Short runs", body: "Easy to start and hard to put down. No sign-up needed." },
    ],
    icon: "/games/bubblesway/icon-512.webp",
    iconLarge: "/games/bubblesway/icon.png",
    screenshots: [
      { src: "/games/bubblesway/screen-1.webp", width: 800, height: 1738, alt: "Gameplay in the Coral Pop theme" },
      { src: "/games/bubblesway/screen-2.webp", width: 800, height: 1689, alt: "Gameplay in the Neon Deep Sea theme with a trail" },
      { src: "/games/bubblesway/screen-3.webp", width: 800, height: 1738, alt: "Customising the bubble" },
      { src: "/games/bubblesway/screen-4.webp", width: 800, height: 1738, alt: "Theme selection" },
      { src: "/games/bubblesway/screen-5.webp", width: 800, height: 1738, alt: "Seven-day daily rewards" },
      { src: "/games/bubblesway/screen-6.webp", width: 800, height: 1738, alt: "Achievements" },
    ],
    theme: { accent: "#36dff5", accentOnLight: "#0a6f8f", secondary: "#ff6f61" },
    appStoreUrl: null,
    platforms: "For iPhone",
    supportEmail: "support@bubblesway.app",
    website: "https://bubblesway.app/",
    legal: {
      privacy: "https://bubblesway.app/privacy/",
      support: "https://bubblesway.app/support/",
    },
  },
  {
    slug: "puzzle-numbers",
    name: "Puzzle Numbers: Slide & Solve",
    subtitle: "Sliding 15 puzzle & live races",
    tagline: "Slide the numbers, solve the puzzle, race your friends live.",
    description: [
      "Puzzle Numbers is the classic 15 puzzle with live races: slide the number tiles into order, alone or against friends and other players.",
      "In a Duo race you and your opponent get the same board at the same moment and watch each other's progress. A Group race puts up to 6 players on one board with a live ranking. The server checks every result, so the fastest real solve wins.",
      "Solo, start at 3×3 and work up to 10×10 (the biggest boards need a bigger screen, like an iPad), solve the new Daily puzzle or beat a move limit in Challenge. Solo modes work offline. Free on the App Store and Google Play, in 18 languages.",
    ],
    features: [
      {
        title: "Duo, live",
        body: "Race a friend, or tap Random to meet another player. Same board, same moment.",
      },
      { title: "Group race, up to 6", body: "Create a group, share its code and follow the live ranking to the finish." },
      {
        title: "A new Daily every day",
        body: "One puzzle a day, the same for everyone. Keep your streak and climb today's leaderboard.",
      },
      {
        title: "Solo, offline too",
        body: "Classic boards from 3×3 up to 10×10, depending on your screen, and Challenge with a limited number of moves.",
      },
      {
        title: "Gems and eight themes",
        body: "Earn gems as you play and spend them on hints and themes that recolour the whole app. No loot boxes.",
      },
      { title: "Gold", body: "A one-time purchase: no daily race limits, no ads between games, a gold frame and a crown." },
    ],
    icon: "/games/puzzle-numbers/icon-512.webp",
    iconLarge: "/games/puzzle-numbers/icon.png",
    // The English App Store set (6.9" iPhone), in store order.
    screenshots: [
      { src: "/games/puzzle-numbers/screen-1.webp", width: 800, height: 1738, alt: "A classic 4×4 puzzle with the time and the number of moves" },
      { src: "/games/puzzle-numbers/screen-2.webp", width: 800, height: 1738, alt: "A live Duo race on the same board, with the opponent's progress" },
      { src: "/games/puzzle-numbers/screen-3.webp", width: 800, height: 1738, alt: "A Group race with six players and a live ranking" },
      { src: "/games/puzzle-numbers/screen-4.webp", width: 800, height: 1738, alt: "The Daily puzzle solved, with an 8-day streak" },
      { src: "/games/puzzle-numbers/screen-5.webp", width: 800, height: 1738, alt: "Challenge: a 5×5 board with a limited number of moves" },
      { src: "/games/puzzle-numbers/screen-6.webp", width: 800, height: 1738, alt: "Colour themes to unlock with gems" },
      { src: "/games/puzzle-numbers/screen-7.webp", width: 800, height: 1738, alt: "The leaderboard, for everyone or only friends" },
      { src: "/games/puzzle-numbers/screen-8.webp", width: 800, height: 1738, alt: "The home screen with smiling number tiles" },
    ],
    theme: { accent: "#ff7a5c", accentOnLight: "#b92c1b", secondary: "#ffd25e" },
    appStoreUrl: "https://apps.apple.com/app/id6815660932",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.beyda.puzzlenumbers",
    platforms: "For iPhone, iPad and Android",
    supportEmail: "puzzlenumbers.sandbox@gmail.com",
    website: "https://puzzlenumbers.app/",
    legal: {
      privacy: "https://puzzlenumbers.app/privacy",
      terms: "https://puzzlenumbers.app/terms",
      deleteData: "https://puzzlenumbers.app/delete",
      tr: { privacy: "https://puzzlenumbers.app/privacy-tr" },
    },
  },
  {
    slug: "snugdoku",
    name: "Snugdoku",
    subtitle: "3 logic puzzles, 3 dailies",
    tagline: "Three puzzles in one app: Place, Connect and Divide.",
    description: [
      "Snugdoku brings three logic puzzles together in one app. Place: put one piece in every row, column and colour region; pieces never touch, not even diagonally. Connect: draw one path from 1 through every number in order and fill every square. Divide: split the board into rectangles, one number in each, and the number is its area.",
      "Every day brings three daily puzzles, the same for everyone, with one shared streak. Every daily gives points for speed and few undos: compare yours on the daily, weekly and all-time leaderboards. Every puzzle has exactly one solution, and a hint places the next correct step on the board.",
      "Hundreds of levels in each mode, four colour themes in light and dark mode, iPhone, iPad and Android, 18 languages, no account needed. It plays offline.",
    ],
    features: [
      { title: "Place", body: "One piece in every row, column and colour region. Pieces never touch, not even diagonally." },
      { title: "Connect", body: "One path from 1 through every number in order, filling every square." },
      { title: "Divide", body: "Split the board into rectangles: one number in each, and the number is its area." },
      { title: "Three dailies, one streak", body: "Three new daily puzzles for everyone, a shared streak and leaderboards for your times." },
      { title: "One solution, always", body: "Every puzzle is checked to have exactly one solution; hints place the next correct step." },
      { title: "Offline, no account", body: "Light and dark mode, iPhone, iPad and Android, 18 languages." },
    ],
    icon: "/games/snugdoku/icon-512.webp",
    iconLarge: "/games/snugdoku/icon.png",
    screenshots: [
      { src: "/games/snugdoku/screens/1-modes.webp", width: 660, height: 1434, alt: "Snugdoku home screen with the three puzzles, Place, Connect and Divide, and today's daily puzzles" },
      { src: "/games/snugdoku/screens/2-place.webp", width: 660, height: 1434, alt: "Place: one piece in every row, column and colour region" },
      { src: "/games/snugdoku/screens/3-connect.webp", width: 660, height: 1434, alt: "Connect: a path from 1 through every number in order" },
      { src: "/games/snugdoku/screens/4-divide.webp", width: 660, height: 1434, alt: "Divide: the board split into rectangles, one number in each" },
      { src: "/games/snugdoku/screens/5-daily.webp", width: 660, height: 1434, alt: "The result screen after a daily puzzle, with time and streak" },
      { src: "/games/snugdoku/screens/6-ranks.webp", width: 660, height: 1434, alt: "The daily leaderboard, with points for each of the three puzzles" },
      { src: "/games/snugdoku/screens/7-looks.webp", width: 660, height: 1434, alt: "Colour themes for the whole app, in light and dark mode" },
    ],
    theme: { accent: "#fdb449", accentOnLight: "#9a5c00", secondary: "#7fd8c4" },
    appStoreUrl: "https://apps.apple.com/app/snugdoku/id6823904798",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.beyda.snugpath",
    platforms: "For iPhone, iPad and Android",
    supportEmail: "snugdoku.sandbox@outlook.com",
    legal: {
      // Hosted here since 2026-10-28 (src/data/legal/snugdoku.tsx); snugdoku-site only redirects to these.
      privacy: "/snugdoku/privacy/",
      terms: "/snugdoku/terms/",
      support: "/snugdoku/support/",
      tr: {
        privacy: "/snugdoku/tr/privacy/",
        terms: "/snugdoku/tr/terms/",
        support: "/snugdoku/tr/support/",
      },
    },
  },
  {
    slug: "sledpaws",
    name: "Sledpaws: Snow Slide",
    subtitle: "Launch, slide, save the pups",
    tagline: "Pull back, aim at the bullseye and let go! Slide through 38 maps with animal riders and bring every lost pup home.",
    description: [
      "Press down the spring launcher, aim at the bullseye on the snow and let go! Your rider shoots down a long track and slides as far as the speed takes it.",
      "Collect coins, upgrade, and go further every run until you cross the finish line and a new world opens. There are 38 maps in 20 themes, from snowy streets, frozen lakes and a lantern village to desert dunes, a candy town, cloud castles, moon craters, a giant toy room and a volcano valley, and every map brings its own twist: trams crossing the road, bounce pads, cracked ice, side wind, rolling snowballs, waves, geysers, low gravity and whirlwinds.",
      "Little lost pups wait along every track. Touch one and it jumps on behind you; bring it home for bonus treasure, but hold on, because a crash sends them tumbling. Every few minutes a bonus slide opens high above the clouds, full of coins. Daily rewards, daily tasks, a free chest and a piggy bank keep every day fresh, and there is no energy and no tickets: play as long as you like.",
    ],
    features: [
      { title: "Hit the bullseye", body: "Press, aim and let go. Slide right through the target's centre for a Perfect start." },
      { title: "38 maps, 20 themes", body: "Every map has its own twist, from cracked ice and side wind to waves, geysers and low gravity on the moon." },
      { title: "Save the lost pups", body: "Pick up pups along the track, bring them home for treasure and fill your pup album." },
      { title: "Bonus sky slides", body: "Every few minutes a coin-filled bonus slide opens above the clouds. Stay on it as long as you can." },
      { title: "11 riders, 25 rides", body: "A cat, panda, penguin, koala, fox, bear, bunny, puppy, giraffe, hedgehog or raccoon in 26 looks, on 25 sleds and themed rides." },
      { title: "A launcher that grows", body: "Upgrades are never lost: your toy spring launcher grows from wood to chrome, crystal ice, gold and rainbow. Daily rewards, tasks and a free chest, and no energy to wait for." },
    ],
    icon: "/games/sledpaws/icon-512.webp",
    iconLarge: "/games/sledpaws/icon.png",
    screenshots: [
      { src: "/games/sledpaws/screen-1.webp", width: 800, height: 1422, alt: "Launch and slide: the gold spring launcher throws the cat's sled off in a burst of confetti on the snow" },
      { src: "/games/sledpaws/screen-2.webp", width: 800, height: 1422, alt: "Flip in mid-air: the cat flips its sled off a bounce pad on the moon" },
      { src: "/games/sledpaws/screen-3.webp", width: 800, height: 1422, alt: "20 wild worlds: a fork with its arrow sign in the snow, a kite pulling the sled through the candy town and across the toy room" },
      { src: "/games/sledpaws/screen-4.webp", width: 800, height: 1422, alt: "Rescue the lost pups: a new pup joins the album" },
      { src: "/games/sledpaws/screen-5.webp", width: 800, height: 1422, alt: "Upgrade your launcher: the spring launcher turns gold" },
      { src: "/games/sledpaws/screen-6.webp", width: 800, height: 1422, alt: "Sky bonus runs: sliding on a coin-filled slide above the clouds" },
      { src: "/games/sledpaws/screen-7.webp", width: 800, height: 1422, alt: "Cute riders: the riders to choose from, and the home screen with the cat on its gold launcher" },
    ],
    theme: { accent: "#5bb8f5", accentOnLight: "#1f7fc4", secondary: "#ffd23f" },
    appStoreUrl: null,
    platforms: "For iPhone, iPad and Android",
    supportEmail: "sledpaws.sandbox@outlook.com",
    // Hosted here (src/data/legal/sledpaws.tsx).
    legal: {
      privacy: "/sledpaws/privacy/",
      terms: "/sledpaws/terms/",
      support: "/sledpaws/support/",
      tr: {
        privacy: "/sledpaws/tr/privacy/",
        terms: "/sledpaws/tr/terms/",
        support: "/sledpaws/tr/support/",
      },
    },
  },
  {
    slug: "lettipop",
    name: "Lettipop",
    subtitle: "Learn words with pictures",
    tagline: "See a picture, spell the word on a letter wheel, hear it spoken.",
    description: [
      "Lettipop is a cute word game for learning vocabulary in another language. Every level shows a picture: swipe the letters on the wheel to spell its word, and hear it read aloud.",
      "880 everyday words across 26 worlds and 212 levels, in 10 languages to learn and 14 app languages. Words you miss come back in Practice, and a short daily review keeps them fresh.",
      "Made for all ages, children included: no account, no chat, no typing, and child-safe ads in the free version. iPhone, iPad and Android.",
    ],
    features: [
      { title: "Picture, wheel, word", body: "A picture with no text on it, a wheel of letters and the word in the language you learn." },
      { title: "Hear every word", body: "Every word is spoken by your device's own voice, on every tap of the picture." },
      { title: "10 languages to learn", body: "English, Spanish, French, German, Italian and more, with the app in 14 languages." },
      { title: "880 words, 26 worlds", body: "Food, animals, home, travel, feelings and more, from first words to everyday life." },
      { title: "Practice and daily review", body: "Missed words wait in Practice; learned words come back in a short daily review." },
      { title: "Safe for kids", body: "No account, no chat and no typing. Ads are always child-directed and never personalised." },
    ],
    icon: "/games/lettipop/icon-512.webp",
    iconLarge: "/games/lettipop/icon.png",
    screenshots: [],
    theme: { accent: "#7b5cfa", accentOnLight: "#5a3ed6", secondary: "#e84a8a" },
    // Release day: "https://apps.apple.com/app/id6846004069" and
    // "https://play.google.com/store/apps/details?id=com.beyda.lettipop".
    appStoreUrl: null,
    playStoreUrl: null,
    platforms: "For iPhone, iPad and Android",
    supportEmail: "hi@codion.tech",
    // Static pages copied from the Lettipop repo (scripts/publish-legal-web.sh); never edit them here.
    legal: {
      privacy: "https://beydadonmezz.github.io/lettipop/privacy",
      terms: "https://beydadonmezz.github.io/lettipop/terms",
      support: "https://beydadonmezz.github.io/lettipop/support",
    },
  },
  {
    slug: "depotfive",
    name: "Depot Five",
    subtitle: "Peel a mountain before spring",
    tagline: "A million potatoes, one winter. Peel by hand, build the machines, feed the town.",
    // The page itself is static HTML (staticSite below): this text only feeds cards and metadata.
    description: [
      "Winter came early and the only road to town is under the snow. In the yard of the cooperative's depot lies the whole town's winter store: a million potatoes, carrots and onions. The old storekeeper is gone, and the depot is yours now.",
      "Peel every piece by hand, build the machines that keep working through the night, keep the stove lit and the kitten fed, and read the letters that arrive on your desk. What you send, what you hide and what you burn decides how the winter ends.",
      "A paid game that plays offline, in 19 languages.",
    ],
    features: [
      { title: "Peel by hand", body: "The blade takes the skin off strip by strip. Potatoes, carrots and onions each peel differently." },
      { title: "Build the machines", body: "From a drum with a crank to the brush line that melts the heap." },
      { title: "Keep it running", body: "Power cuts and breakdowns: take the flashlight, find the fuse box and put it right." },
      { title: "Letters and choices", body: "The director, your daughter and a hungry neighbour write to you. Three endings." },
    ],
    icon: "/games/depotfive/icon-512.webp",
    iconLarge: "/games/depotfive/icon.png",
    screenshots: [],
    theme: { accent: "#f0a848", accentOnLight: "#9a4a0c", secondary: "#9aa6b2" },
    // Release day: "https://apps.apple.com/app/id6847673710" and
    // "https://play.google.com/store/apps/details?id=com.beyda.depotfive".
    appStoreUrl: null,
    playStoreUrl: null,
    platforms: "For iPhone, iPad and Android",
    supportEmail: "depotfive.sandbox@outlook.com",
    // Static pages copied from the Depot Five repo's site/ folder (its site/README.md); never edit them here.
    // The old address /depotfive-site/ (its own repo) redirects to these pages and must stay published.
    staticSite: [
      "", "privacy", "terms", "support", "tr", "tr/privacy", "tr/terms", "tr/support",
      "de", "fr", "es", "es-419", "it", "pt-BR", "pl", "ru", "uk", "ar", "ja", "ko", "zh-Hans", "zh-Hant", "id", "vi", "th",
    ],
    legal: {
      privacy: "/depotfive/privacy/",
      terms: "/depotfive/terms/",
      support: "/depotfive/support/",
      tr: {
        privacy: "/depotfive/tr/privacy/",
        terms: "/depotfive/tr/terms/",
        support: "/depotfive/tr/support/",
      },
    },
  },
  {
    slug: "sandbots",
    name: "Sandbots: Sand Digging Game",
    subtitle: "Dig up a buried city",
    tagline: "Dig the desert by hand, build a team of little robots and bring a buried city back to light.",
    // The pages are in src/app/sandbots/ (written by the Sandbots repo, wide pictures, Turkish too): this text only feeds the cards.
    description: [
      "Start with your bare hand, then a spoon, a ladle and ever bigger shovels. Carry the desert sand to Raza's caravanserai, sell it, and build a team of cheerful little robots and big vehicles that dig with you.",
      "Street by street the city of Zerah comes back into the light. Lay belts wherever you like, drive across the dunes by jeep, fill the museum, and dig together with up to three friends.",
      "A paid game that plays offline, in 18 languages.",
    ],
    features: [
      { title: "Dig by hand", body: "Eight tools, from your bare hand to a sand gun. The sand gives way where you dig, and stays dug." },
      { title: "Build your team", body: "Little robots, trucks and a giant excavator that keep working while you are away." },
      { title: "Play with friends", body: "Up to four explorers in one city, joined with a room code. No chat, only friendly gestures." },
      { title: "Uncover the story", body: "Houses, temples and an old hourglass wait under the sand." },
    ],
    icon: "/games/sandbots/icon-512.webp",
    iconLarge: "/games/sandbots/icon.png",
    screenshots: [],
    theme: { accent: "#f6b73c", accentOnLight: "#8a5210", secondary: "#2bb5a8" },
    appStoreUrl: null,
    playStoreUrl: null,
    platforms: "For iPhone, iPad and Android",
    supportEmail: "sandbots.sandbox@outlook.com",
    // Its own pages, not generated by app/[game]: src/app/sandbots/, written by tools/web/build_pages.py of the Sandbots repo.
    staticSite: [
      "", "privacy", "terms", "support", "delete-data",
      "tr", "tr/privacy", "tr/terms", "tr/support", "tr/delete-data",
    ],
    legal: {
      privacy: "/sandbots/privacy/",
      terms: "/sandbots/terms/",
      support: "/sandbots/support/",
      tr: {
        privacy: "/sandbots/tr/privacy/",
        terms: "/sandbots/tr/terms/",
        support: "/sandbots/tr/support/",
      },
    },
  },
  {
    slug: "lastpixel",
    name: "Last Pixel",
    subtitle: "Pixel RPG platformer adventure",
    tagline: "The Great Lantern has gone out. Run, jump and fight through five worlds to bring the light back.",
    // The page itself is static HTML (staticSite below): this text only feeds cards and metadata.
    description: [
      "One night the Shadow King blew out the Great Lantern, and its light broke into a million pixels. Only one still glows: Lux. Run, jump and fight your way through five worlds with Finn, the lamplighter's apprentice, and bring the light back.",
      "500 stages, 19 heroes with their own skills, bosses to free from the shadow and pets that follow you around.",
      "Free to play in 19 languages, with ads and optional in-app purchases. No account needed.",
    ],
    features: [
      { title: "500 stages in five worlds", body: "Forest, river, lava, desert and ice, with caves, temples, libraries and secret rooms off the path." },
      { title: "19 heroes, seven fighting styles", body: "Swords, bows, spells, spears, fists, heavy blades and ninja stars, each hero with three skills and an ultimate." },
      { title: "Bosses worth preparing for", body: "They get angrier as they weaken. Level up, find a better weapon and try again." },
      { title: "20 pets", body: "They run, fly or hop along behind you and bring extra coins or charge your ultimate." },
    ],
    icon: "/games/lastpixel/icon-512.webp",
    iconLarge: "/games/lastpixel/icon.png",
    screenshots: [],
    theme: { accent: "#f5c65a", accentOnLight: "#7a4a00", secondary: "#5a3f9e" },
    // Release day: "https://apps.apple.com/app/id6851779777" and
    // "https://play.google.com/store/apps/details?id=com.beyda.lastpixel".
    appStoreUrl: null,
    playStoreUrl: null,
    platforms: "For iPhone, iPad and Android",
    supportEmail: "lastpixel-support@googlegroups.com",
    // Static pages built by the Last Pixel repo (tools/site/build.py); never edit them here.
    // The old address /lastpixel-site/ (its own repo) redirects to these pages and must stay published.
    staticSite: ["", "privacy", "terms", "support", "tr", "tr/privacy", "tr/terms", "tr/support"],
    legal: {
      privacy: "/lastpixel/privacy/",
      terms: "/lastpixel/terms/",
      support: "/lastpixel/support/",
      tr: {
        privacy: "/lastpixel/tr/privacy/",
        terms: "/lastpixel/tr/terms/",
        support: "/lastpixel/tr/support/",
      },
    },
  },
];
