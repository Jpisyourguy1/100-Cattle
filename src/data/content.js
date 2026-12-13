// =====================================================================
//  100 CATTLE: CONTENT
//  Every word on the site comes from this file. Edit anything you like.
//
//  Words in {curly braces} get filled in by the game automatically.
//  Keep them, but you can move them around in the sentence:
//    {n}        a number (count, streak, matches)
//    {day}      the daily puzzle number
//    {friend}   the friend who sent a challenge
//    {me} {them} the two players' names on the friend result
//    {answer}   what the player typed
//    {squares}  the row of 🟩🟨⬛ result squares
//    {herd}     how many cattle are still in your herd
//    {domain}   the site address below
//  Use \n inside share card text for a new line.
// =====================================================================

(typeof window !== "undefined" ? window : globalThis).CATTLE_DATA = {

  site: {
    name: "100 Cattle",
    domain: "100cattle.io",
    tiktok: "https://www.tiktok.com/@100cattle.io"
  },

  // ---------- All on-screen text ----------
  text: {
    // Opening stampede
    introButton: "Get in",

    // Header
    streak: "{n} day streak",

    // Home page
    heroBlurb: "How special are you actually?",
    namePlaceholder: "Your name",
    playStart: "Run",
    playResults: "See the damage",
    playChallenge: "Prove them wrong",
    playCompare: "Compare",
    challengeBanner: "{friend} doesn't think you're in their herd.",

    // The herd (shown behind every question)
    herdCountLabel: "cattle still with you",
    herdLost: "−{n}",

    // Answering
    answerPlaceholder: "First thing in your head",
    lockButton: "Lock it in",
    judging: "Counting heads…",

    // After each answer
    revealMatch: "{n}% of people agreed with you",
    revealLone: "Nobody said that. Nobody.",
    revealNonsense: "That's not even an answer.",
    yourAnswer: "you: {answer}",
    revealBlank: "You froze.",
    youSaid: "“{answer}”",
    youSaidNothing: "",
    nextButton: "Next",
    lastNextButton: "How bad is it",

    // Results
    herdLabel: "cattle left",
    resultSpecial: "{n} of people are more special than you",
    graphYou: "you",
    graphLeft: "cattle",
    graphRight: "special",
    copyShare: "Share",
    shareCard: "100 Cattle #{day}\n{squares}\n{herd}/100 cattle stuck with me\n{domain}",
    copyLink: "Challenge a friend",
    playAgain: "Again. New questions.",
    playUnlimited: "Unlimited · $5",

    // Paywall
    paywallTitle: "Unlimited herds",
    paywallBody: "One free round a day. Pay $5 once and play as much as you want.",
    paywallBuy: "Pay $5",
    paywallClose: "Nah",
    paywallNotReady: "Payments aren't set up yet.",
    paywallThanks: "You're in. Play forever.",
    paywallChecking: "Checking your payment…",
    paywallFailed: "Couldn't find that payment. Try again or restore below.",
    paywallOffline: "Couldn't reach the server. Try again in a sec.",
    restoreOpen: "Already paid? Get it back",
    restoreEmail: "Email you paid with",
    restoreSend: "Send me a code",
    restoreSent: "If that email paid, a code is in your inbox.",
    restoreCode: "8-letter code",
    restoreUnlock: "Unlock",
    restoreBadCode: "Wrong or old code.",

    // Friend comparison
    friendTitle: "{me} & {them}: {n}/5",
    friendShare: "{me} & {them}: {n}/5 same answers\n{squares}\n{domain}",
    copyFriend: "Share",
    youFallback: "You",
    friendFallback: "Some guy",

    // Pop-up messages
    toastShare: "Copied. Go post it.",
    toastLink: "Link copied. Send it.",
    toastFriend: "Copied.",
    toastCopyFail: "Couldn't copy. Do it yourself."
  },

  // ---------- Unlimited mode ($5) ----------
  // Everyone gets the daily set free. Unlimited = random rounds from all prompts.
  // Payments are checked by the small server in functions/ (see docs/PAYMENTS.md).
  // In Stripe, set the payment link's after-payment redirect to:
  //   https://100cattle.io/?paid={CHECKOUT_SESSION_ID}
  unlimited: {
    checkoutUrl: "https://buy.stripe.com/6oU6oGesO91w0I1ckCaZi01",
    apiBase: "/api"
  },

  // ---------- Answer scoring ----------
  // An AI judge (functions/api/judge.js) estimates how many of 100 people would
  // give each answer. It uses the listed numbers below when an answer matches one,
  // and makes a realistic estimate for anything else.
  //
  // Ragebait: the number players SEE is always marked up from the real one.
  //   Normal answers (3+ real people) show between floor and cap:
  //     shown = floor + (cap - floor) × real / topAt
  //     e.g. real 3 → 55%, real 10 → 62%, real 20 → 72%, real 40+ → 92%
  //   Rare answers use the niche list: real 0 → 3%, 1 → 21%, 2 → 41%
  //   So under 50% needs a genuinely rare answer, and under 5% needs one the
  //   judge thinks basically nobody else would say.
  // Blank answers and keyboard mashing get no markup.
  ragebait: {
    floor: 52,
    cap: 92,
    topAt: 40,
    niche: [3, 21, 41]
  },

  // ---------- "x% of people are more special than you" (results screen) ----------
  // Based on the cattle left at the end: 1 left → floor %, 100 left → cap %.
  special: { floor: 30, cap: 99 },

  // ---------- Background music ----------
  // A little Old West loop made in the browser. on: false turns it off for everyone.
  // volume: 0 to 1. bpm: speed. Players can mute it with the speaker button.
  music: { on: true, volume: 0.35, bpm: 104 },

  // ---------- Jabs ----------
  // One random line shown under "x% of people agreed with you".
  // The highest tier the shown % reaches is used. The 5% tier roasts niche answers,
  // the 0% tier is for the ultra-rare ones (under 5%).
  jabs: [
    { minPct: 80, lines: [
      "Straight up bot.",
      "You're not a person. You're a default setting.",
      "Your parents could've just bought a printer.",
      "NPC. Zero dialogue options.",
      "Nobody will remember you said that. Including you.",
      "Your brain is on airplane mode.",
      "Somewhere a focus group is proud of you.",
      "You're a stock photo with a pulse.",
      "Copy. Paste. Human."
    ] },
    { minPct: 65, lines: [
      "Background character energy.",
      "The algorithm owns you.",
      "You have the personality of a beige wall.",
      "That answer came free with your phone.",
      "Even your hot takes are lukewarm.",
      "You're the reason ads work.",
      "Your search history is just \"what should I like\".",
      "Built in a factory. Sold in bulk."
    ] },
    { minPct: 50, lines: [
      "Mid. Like you.",
      "Safe pick, coward.",
      "Boring answer from a boring person.",
      "You've never had an original thought.",
      "Wow. A follower.",
      "Your vibe is \"waiting room\".",
      "That's the answer of someone who claps when the plane lands."
    ] },
    { minPct: 5, lines: [
      "Weirdo.",
      "Nobody asked. Literally nobody.",
      "Touch grass.",
      "That's why you eat lunch alone.",
      "Not quirky. Just wrong.",
      "The herd saw that and left."
    ] },
    { minPct: 0, lines: [
      "Congrats, you're actually original. Still alone though.",
      "Unique. Like a rash.",
      "One of one. Nobody's lining up for a second.",
      "You're not a cow. You're a cryptid."
    ] }
  ],

  // ---------- How the herd shrinks ----------
  // Every round starts with 100 cattle (one of them is you, in the red bandana).
  // After each answer the herd keeps a share, based on the SHOWN number:
  //   shown at or above fullHerdAt keeps the whole herd
  //   lower numbers slide down to leastKeeps (shown 0 keeps leastKeeps)
  //   keyboard mashing keeps nonsenseKeeps, running out of time keeps noAnswerKeeps
  // Numbers are fractions: 0.5 = half the herd stays.
  herdRules: {
    fullHerdAt: 75,
    leastKeeps: 0.5,
    nonsenseKeeps: 0.15,
    noAnswerKeeps: 0.5,
    minimumHerd: 1
  },

  // Result squares, by shown number: 🟩 at or above green, 🟨 at or above yellow, else ⬛
  squares: { green: 70, yellow: 50 },


  // ---------- Herd types (results screen) ----------
  // Given out by how many cattle are left at the end (1 to 100).
  // A player gets the first type whose minHerd they reach, checking from the top.
  herdTypes: [
    { minHerd: 100, emoji: "🐑", name: "Sheep" },
    { minHerd: 60,  emoji: "🐄", name: "Normie" },
    { minHerd: 30,  emoji: "🤨", name: "Questionable" },
    { minHerd: 10,  emoji: "🦝", name: "Feral" },
    { minHerd: 1,   emoji: "💀", name: "Abandoned" }
  ],

  // ---------- Prompts ----------
  // answers: most common answer first. pct = how many of 100 gave it.
  //   These pct numbers are GUESSES until real players exist. Swap them for real data later.
  // aliases: other spellings/wordings that count as the same answer.
  // Every question is about the player: a mix of favorites and everyday stuff.
  // Unlimited mode draws from all of them.
  prompts: [
    { id: "horror", prompt: "Your favorite horror movie",
      answers: [ { text: "scream", pct: 14, aliases: ["scream 1", "ghostface"] }, { text: "the conjuring", pct: 12, aliases: ["conjuring"] }, { text: "halloween", pct: 9, aliases: ["michael myers"] }, { text: "it", pct: 9, aliases: ["pennywise", "it chapter one"] }, { text: "the shining", pct: 8, aliases: ["shining"] }, { text: "get out", pct: 6 } ] },
    { id: "comfort", prompt: "The show you rewatch when you're sad",
      answers: [ { text: "the office", pct: 26, aliases: ["office"] }, { text: "friends", pct: 14 }, { text: "parks and rec", pct: 9, aliases: ["parks and recreation"] }, { text: "brooklyn nine-nine", pct: 7, aliases: ["brooklyn 99", "b99"] }, { text: "gilmore girls", pct: 6 }, { text: "spongebob", pct: 5, aliases: ["spongebob squarepants"] } ] },
    { id: "fastfood", prompt: "Your go-to fast food spot",
      answers: [ { text: "mcdonald's", pct: 26, aliases: ["mcdonalds", "mcds", "mickey d's"] }, { text: "chick-fil-a", pct: 18, aliases: ["chick fil a", "chickfila"] }, { text: "taco bell", pct: 12 }, { text: "wendy's", pct: 8, aliases: ["wendys"] }, { text: "chipotle", pct: 8 }, { text: "in-n-out", pct: 6, aliases: ["in n out"] } ] },
    { id: "topping", prompt: "The only pizza topping you trust",
      answers: [ { text: "pepperoni", pct: 40, aliases: ["pepperonis", "peperoni"] }, { text: "sausage", pct: 11, aliases: ["italian sausage"] }, { text: "plain cheese", pct: 10, aliases: ["cheese", "just cheese"] }, { text: "mushrooms", pct: 8, aliases: ["mushroom"] }, { text: "pineapple", pct: 6, aliases: ["hawaiian"] } ] },
    { id: "animated", prompt: "Your favorite animated movie",
      answers: [ { text: "shrek", pct: 14, aliases: ["shrek 2"] }, { text: "toy story", pct: 13, aliases: ["toy story 3", "toy story 2"] }, { text: "the lion king", pct: 12, aliases: ["lion king"] }, { text: "spirited away", pct: 7 }, { text: "finding nemo", pct: 6, aliases: ["nemo"] }, { text: "into the spider-verse", pct: 6, aliases: ["spiderverse", "spider-verse", "across the spider-verse"] } ] },
    { id: "bedapp", prompt: "Last app you open before bed",
      answers: [ { text: "tiktok", pct: 32, aliases: ["tik tok"] }, { text: "instagram", pct: 17, aliases: ["insta", "ig"] }, { text: "youtube", pct: 12, aliases: ["yt"] }, { text: "snapchat", pct: 9, aliases: ["snap"] }, { text: "reddit", pct: 6 }, { text: "alarm", pct: 5, aliases: ["clock", "alarm clock"] } ] },
    { id: "videogame", prompt: "Your favorite video game ever",
      answers: [ { text: "minecraft", pct: 17 }, { text: "gta 5", pct: 9, aliases: ["gta", "grand theft auto", "gta v"] }, { text: "mario kart", pct: 8, aliases: ["mario kart 8"] }, { text: "zelda", pct: 8, aliases: ["breath of the wild", "botw", "tears of the kingdom", "ocarina of time"] }, { text: "fortnite", pct: 6 }, { text: "red dead redemption 2", pct: 6, aliases: ["rdr2", "red dead"] } ] },
    { id: "crush", prompt: "Your celebrity crush",
      answers: [ { text: "zendaya", pct: 9 }, { text: "ryan gosling", pct: 8, aliases: ["gosling"] }, { text: "timothée chalamet", pct: 7, aliases: ["timothee chalamet", "timmy", "chalamet"] }, { text: "margot robbie", pct: 6 }, { text: "pedro pascal", pct: 6 }, { text: "sydney sweeney", pct: 6 } ] },
    { id: "hero", prompt: "The superhero you'd be",
      answers: [ { text: "spider-man", pct: 24, aliases: ["spiderman", "spidey"] }, { text: "batman", pct: 17 }, { text: "iron man", pct: 12, aliases: ["ironman", "tony stark"] }, { text: "superman", pct: 8 }, { text: "deadpool", pct: 6 }, { text: "the flash", pct: 5, aliases: ["flash"] } ] },
    { id: "house", prompt: "Your Hogwarts house",
      answers: [ { text: "gryffindor", pct: 34, aliases: ["griffindor"] }, { text: "ravenclaw", pct: 22 }, { text: "slytherin", pct: 21, aliases: ["slitherin"] }, { text: "hufflepuff", pct: 17 } ] },
    { id: "dogname", prompt: "What you'd name your dog",
      answers: [ { text: "max", pct: 8 }, { text: "bella", pct: 7 }, { text: "charlie", pct: 6 }, { text: "luna", pct: 6 }, { text: "buddy", pct: 5 }, { text: "cooper", pct: 4 } ] },
    { id: "decade", prompt: "The decade you'd live in",
      answers: [ { text: "the 80s", pct: 30, aliases: ["80s", "1980s", "eighties"] }, { text: "the 90s", pct: 25, aliases: ["90s", "1990s", "nineties"] }, { text: "the 70s", pct: 12, aliases: ["70s", "1970s", "seventies"] }, { text: "the 60s", pct: 9, aliases: ["60s", "1960s", "sixties"] }, { text: "the 20s", pct: 7, aliases: ["1920s", "roaring 20s", "twenties"] } ] },
    { id: "fear", prompt: "Your biggest fear",
      answers: [ { text: "spiders", pct: 17, aliases: ["spider", "arachnids"] }, { text: "heights", pct: 15, aliases: ["falling"] }, { text: "death", pct: 11, aliases: ["dying"] }, { text: "snakes", pct: 9, aliases: ["snake"] }, { text: "the ocean", pct: 7, aliases: ["deep water", "ocean", "sharks"] }, { text: "being alone", pct: 6, aliases: ["loneliness", "dying alone"] } ] },
    { id: "excuse", prompt: "Your go-to excuse for being late",
      answers: [ { text: "traffic", pct: 30, aliases: ["bad traffic", "stuck in traffic"] }, { text: "overslept", pct: 20, aliases: ["slept in", "alarm didn't go off", "my alarm"] }, { text: "lost track of time", pct: 10, aliases: ["time got away"] }, { text: "car trouble", pct: 7, aliases: ["car wouldn't start", "flat tire"] }, { text: "couldn't find parking", pct: 5, aliases: ["parking"] }, { text: "the dog", pct: 4, aliases: ["my dog", "dog"] } ] },
    { id: "home", prompt: "First thing you do when you get home",
      answers: [ { text: "take off my shoes", pct: 22, aliases: ["shoes off", "take shoes off"] }, { text: "lie down", pct: 14, aliases: ["nap", "go to bed", "bed", "lay down"] }, { text: "eat", pct: 12, aliases: ["snack", "raid the fridge", "food"] }, { text: "take off my bra", pct: 9, aliases: ["bra off"] }, { text: "change into comfy clothes", pct: 8, aliases: ["sweatpants", "pajamas", "change clothes", "pjs"] }, { text: "shower", pct: 6, aliases: ["take a shower"] } ] },
    { id: "cantsleep", prompt: "What you do when you can't sleep",
      answers: [ { text: "scroll on my phone", pct: 38, aliases: ["phone", "scroll", "tiktok", "doomscroll"] }, { text: "watch tv", pct: 14, aliases: ["netflix", "youtube", "watch something"] }, { text: "overthink", pct: 8, aliases: ["stare at the ceiling", "think", "overthink everything"] }, { text: "read", pct: 8, aliases: ["read a book"] }, { text: "count sheep", pct: 6, aliases: ["sheep"] }, { text: "eat a snack", pct: 5, aliases: ["eat", "snack"] } ] },
    { id: "wallpaper", prompt: "What's on your lock screen",
      answers: [ { text: "my pet", pct: 18, aliases: ["dog", "cat", "my dog", "my cat"] }, { text: "my partner", pct: 14, aliases: ["girlfriend", "boyfriend", "gf", "bf", "wife", "husband"] }, { text: "my family", pct: 10, aliases: ["family", "kids", "my kids"] }, { text: "the default one", pct: 10, aliases: ["default", "stock wallpaper"] }, { text: "nature", pct: 8, aliases: ["landscape", "mountains", "sunset", "beach"] }, { text: "a celebrity", pct: 5, aliases: ["celebrity"] } ] },
    { id: "million", prompt: "First thing you'd buy with a million dollars",
      answers: [ { text: "a house", pct: 38, aliases: ["house", "home", "mansion"] }, { text: "a car", pct: 20, aliases: ["car", "new car", "lambo"] }, { text: "pay off debt", pct: 9, aliases: ["student loans", "debt", "bills"] }, { text: "a vacation", pct: 6, aliases: ["trip", "travel", "vacation"] }, { text: "stocks", pct: 5, aliases: ["invest", "investing", "bitcoin"] } ] },
    { id: "subject", prompt: "Your worst subject in school",
      answers: [ { text: "math", pct: 45, aliases: ["maths", "algebra", "calculus", "geometry"] }, { text: "chemistry", pct: 12, aliases: ["chem"] }, { text: "history", pct: 9 }, { text: "english", pct: 7 }, { text: "spanish", pct: 6, aliases: ["french", "foreign language"] }, { text: "physics", pct: 5 } ] },
    { id: "kidjob", prompt: "What you wanted to be as a kid",
      answers: [ { text: "astronaut", pct: 12 }, { text: "vet", pct: 11, aliases: ["veterinarian"] }, { text: "doctor", pct: 10 }, { text: "firefighter", pct: 8, aliases: ["fireman"] }, { text: "teacher", pct: 7 }, { text: "pro athlete", pct: 7, aliases: ["nba player", "football player", "soccer player", "athlete"] } ] },
    { id: "coffee", prompt: "How you take your coffee",
      answers: [ { text: "cream and sugar", pct: 26, aliases: ["milk and sugar", "regular"] }, { text: "black", pct: 20, aliases: ["black coffee"] }, { text: "iced", pct: 14, aliases: ["iced coffee", "cold brew"] }, { text: "i don't drink coffee", pct: 12, aliases: ["dont", "no coffee", "tea", "i don't"] }, { text: "latte", pct: 8, aliases: ["oat milk latte"] }, { text: "just milk", pct: 6, aliases: ["cream", "milk"] } ] },
    { id: "leaveparty", prompt: "Your excuse to leave a party early",
      answers: [ { text: "i'm tired", pct: 24, aliases: ["tired", "sleepy"] }, { text: "early morning tomorrow", pct: 18, aliases: ["work tomorrow", "have to work", "early shift"] }, { text: "i don't feel good", pct: 9, aliases: ["sick", "headache"] }, { text: "my dog", pct: 9, aliases: ["feed the dog", "pet"] }, { text: "i just leave", pct: 8, aliases: ["irish goodbye", "ghost", "sneak out"] }, { text: "my ride is leaving", pct: 5, aliases: ["ride"] } ] },
    { id: "actionmovie", prompt: "Your favorite action movie",
      answers: [ { text: "the dark knight", pct: 12, aliases: ["dark knight", "batman"] }, { text: "john wick", pct: 11 }, { text: "die hard", pct: 8 }, { text: "mad max: fury road", pct: 7, aliases: ["mad max", "fury road"] }, { text: "avengers: endgame", pct: 7, aliases: ["endgame", "avengers"] }, { text: "top gun: maverick", pct: 6, aliases: ["top gun", "maverick"] } ] },
    { id: "romcom", prompt: "Your favorite rom-com",
      answers: [ { text: "10 things i hate about you", pct: 12, aliases: ["10 things"] }, { text: "how to lose a guy in 10 days", pct: 9, aliases: ["how to lose a guy"] }, { text: "crazy rich asians", pct: 9 }, { text: "the notebook", pct: 8, aliases: ["notebook"] }, { text: "50 first dates", pct: 6 }, { text: "notting hill", pct: 6 } ] },
    { id: "scifi", prompt: "Your favorite sci-fi movie",
      answers: [ { text: "interstellar", pct: 18 }, { text: "star wars", pct: 15, aliases: ["empire strikes back", "a new hope"] }, { text: "the matrix", pct: 11, aliases: ["matrix"] }, { text: "inception", pct: 9 }, { text: "back to the future", pct: 7 }, { text: "alien", pct: 5, aliases: ["aliens"] } ] },
    { id: "disney", prompt: "Your favorite Disney movie",
      answers: [ { text: "the lion king", pct: 18, aliases: ["lion king"] }, { text: "aladdin", pct: 10 }, { text: "frozen", pct: 9 }, { text: "tangled", pct: 8 }, { text: "moana", pct: 7 }, { text: "beauty and the beast", pct: 6 } ] },
    { id: "artist", prompt: "The artist you've played most this year",
      answers: [ { text: "taylor swift", pct: 16, aliases: ["taylor", "tswift"] }, { text: "drake", pct: 9 }, { text: "the weeknd", pct: 7, aliases: ["weeknd"] }, { text: "sza", pct: 6 }, { text: "bad bunny", pct: 6 }, { text: "kendrick lamar", pct: 5, aliases: ["kendrick"] } ] },
    { id: "breakfast", prompt: "Your go-to breakfast",
      answers: [ { text: "eggs", pct: 18, aliases: ["scrambled eggs", "eggs and toast"] }, { text: "cereal", pct: 15 }, { text: "nothing", pct: 14, aliases: ["i skip it", "coffee", "just coffee"] }, { text: "toast", pct: 8 }, { text: "pancakes", pct: 6 }, { text: "a bagel", pct: 6, aliases: ["bagel"] } ] },
    { id: "sandwich", prompt: "Your go-to sandwich",
      answers: [ { text: "turkey", pct: 16, aliases: ["turkey sandwich"] }, { text: "grilled cheese", pct: 14 }, { text: "blt", pct: 10 }, { text: "ham and cheese", pct: 9, aliases: ["ham"] }, { text: "pb&j", pct: 9, aliases: ["peanut butter and jelly", "pbj"] }, { text: "italian sub", pct: 6, aliases: ["italian"] } ] },
    { id: "snack", prompt: "Your go-to snack",
      answers: [ { text: "chips", pct: 22 }, { text: "popcorn", pct: 10 }, { text: "cheese", pct: 8, aliases: ["cheese stick", "string cheese"] }, { text: "fruit", pct: 7, aliases: ["apple", "grapes"] }, { text: "cookies", pct: 6 }, { text: "pretzels", pct: 6 } ] },
    { id: "sport", prompt: "The sport you'd watch all day",
      answers: [ { text: "football", pct: 32, aliases: ["nfl"] }, { text: "basketball", pct: 22, aliases: ["nba"] }, { text: "soccer", pct: 14, aliases: ["futbol", "premier league"] }, { text: "baseball", pct: 9, aliases: ["mlb"] }, { text: "hockey", pct: 6, aliases: ["nhl"] }, { text: "tennis", pct: 4 } ] },
    { id: "season", prompt: "Your favorite season",
      answers: [ { text: "fall", pct: 45, aliases: ["autumn"] }, { text: "summer", pct: 25 }, { text: "spring", pct: 16 }, { text: "winter", pct: 12 } ] },
    { id: "holiday", prompt: "Your favorite holiday",
      answers: [ { text: "christmas", pct: 42, aliases: ["xmas"] }, { text: "halloween", pct: 26 }, { text: "thanksgiving", pct: 14 }, { text: "my birthday", pct: 6, aliases: ["birthday"] }, { text: "4th of july", pct: 5, aliases: ["fourth of july", "july 4th"] } ] },
    { id: "color", prompt: "Your favorite color",
      answers: [ { text: "blue", pct: 30 }, { text: "green", pct: 14 }, { text: "purple", pct: 12 }, { text: "black", pct: 11 }, { text: "red", pct: 10 }, { text: "pink", pct: 7 } ] },
    { id: "animal", prompt: "Your favorite animal",
      answers: [ { text: "dogs", pct: 30, aliases: ["dog"] }, { text: "cats", pct: 12, aliases: ["cat"] }, { text: "elephants", pct: 7, aliases: ["elephant"] }, { text: "pandas", pct: 6, aliases: ["panda"] }, { text: "otters", pct: 5, aliases: ["otter"] }, { text: "penguins", pct: 5, aliases: ["penguin"] } ] },
    { id: "sitcomchar", prompt: "Your favorite sitcom character",
      answers: [ { text: "michael scott", pct: 14, aliases: ["michael"] }, { text: "dwight schrute", pct: 8, aliases: ["dwight"] }, { text: "ron swanson", pct: 7, aliases: ["ron"] }, { text: "chandler bing", pct: 7, aliases: ["chandler"] }, { text: "jake peralta", pct: 5, aliases: ["jake"] }, { text: "kramer", pct: 4 } ] },
    { id: "cartoon", prompt: "Your favorite cartoon as a kid",
      answers: [ { text: "spongebob", pct: 28, aliases: ["spongebob squarepants"] }, { text: "scooby-doo", pct: 8, aliases: ["scooby doo"] }, { text: "rugrats", pct: 7 }, { text: "tom and jerry", pct: 7 }, { text: "pokémon", pct: 6, aliases: ["pokemon"] }, { text: "avatar: the last airbender", pct: 6, aliases: ["avatar", "atla"] } ] },
    { id: "restaurant", prompt: "Your go-to sit-down restaurant",
      answers: [ { text: "olive garden", pct: 16 }, { text: "applebee's", pct: 10, aliases: ["applebees"] }, { text: "texas roadhouse", pct: 9 }, { text: "the cheesecake factory", pct: 8, aliases: ["cheesecake factory"] }, { text: "chili's", pct: 7, aliases: ["chilis"] }, { text: "outback", pct: 5, aliases: ["outback steakhouse"] } ] },
    { id: "boardgame", prompt: "Your favorite board game",
      answers: [ { text: "monopoly", pct: 22 }, { text: "uno", pct: 14 }, { text: "scrabble", pct: 8 }, { text: "clue", pct: 8 }, { text: "catan", pct: 7, aliases: ["settlers of catan"] }, { text: "chess", pct: 7 } ] },
    { id: "superpower", prompt: "The superpower you'd pick",
      answers: [ { text: "flying", pct: 30, aliases: ["flight", "fly"] }, { text: "teleportation", pct: 22, aliases: ["teleport"] }, { text: "invisibility", pct: 12, aliases: ["invisible"] }, { text: "mind reading", pct: 9, aliases: ["read minds", "telepathy"] }, { text: "time travel", pct: 8 }, { text: "super strength", pct: 4, aliases: ["strength"] } ] },
    { id: "dessert", prompt: "Your favorite dessert",
      answers: [ { text: "cheesecake", pct: 14 }, { text: "ice cream", pct: 14 }, { text: "brownies", pct: 10, aliases: ["brownie"] }, { text: "chocolate cake", pct: 9, aliases: ["cake"] }, { text: "cookies", pct: 8 }, { text: "tiramisu", pct: 5 } ] },
    { id: "binge", prompt: "The last show you binged",
      answers: [ { text: "stranger things", pct: 9 }, { text: "the office", pct: 6, aliases: ["office"] }, { text: "wednesday", pct: 5 }, { text: "the bear", pct: 5 }, { text: "squid game", pct: 5 }, { text: "severance", pct: 4 } ] },
    { id: "youtuber", prompt: "A YouTuber you actually watch",
      answers: [ { text: "mrbeast", pct: 22, aliases: ["mr beast"] }, { text: "markiplier", pct: 6 }, { text: "pewdiepie", pct: 6 }, { text: "dude perfect", pct: 5 }, { text: "mkbhd", pct: 4, aliases: ["marques brownlee"] }, { text: "ishowspeed", pct: 4, aliases: ["speed"] } ] },
    { id: "marvel", prompt: "Your favorite Marvel movie",
      answers: [ { text: "avengers: endgame", pct: 18, aliases: ["endgame"] }, { text: "avengers: infinity war", pct: 12, aliases: ["infinity war"] }, { text: "iron man", pct: 10 }, { text: "guardians of the galaxy", pct: 9, aliases: ["guardians"] }, { text: "spider-man: no way home", pct: 8, aliases: ["no way home"] }, { text: "black panther", pct: 7 } ] },
    { id: "villain", prompt: "Your favorite movie villain",
      answers: [ { text: "the joker", pct: 26, aliases: ["joker"] }, { text: "darth vader", pct: 16, aliases: ["vader"] }, { text: "thanos", pct: 10 }, { text: "hannibal lecter", pct: 6, aliases: ["hannibal"] }, { text: "voldemort", pct: 5 }, { text: "loki", pct: 5 } ] },
    { id: "starbucks", prompt: "Your Starbucks order",
      answers: [ { text: "caramel macchiato", pct: 14 }, { text: "i don't go to starbucks", pct: 10, aliases: ["none", "nothing", "i don't"] }, { text: "iced coffee", pct: 10 }, { text: "pumpkin spice latte", pct: 8, aliases: ["psl"] }, { text: "a frappuccino", pct: 8, aliases: ["frappuccino", "frap"] }, { text: "chai latte", pct: 7, aliases: ["chai"] } ] },
    { id: "condiment", prompt: "The condiment you put on everything",
      answers: [ { text: "ketchup", pct: 26 }, { text: "ranch", pct: 22 }, { text: "hot sauce", pct: 16, aliases: ["sriracha", "franks", "tabasco"] }, { text: "mayo", pct: 8, aliases: ["mayonnaise"] }, { text: "bbq sauce", pct: 7, aliases: ["barbecue sauce", "bbq"] }, { text: "mustard", pct: 5 } ] },
    { id: "pasta", prompt: "Your favorite pasta",
      answers: [ { text: "mac and cheese", pct: 18, aliases: ["mac n cheese"] }, { text: "spaghetti", pct: 18, aliases: ["spaghetti and meatballs"] }, { text: "fettuccine alfredo", pct: 14, aliases: ["alfredo"] }, { text: "lasagna", pct: 12 }, { text: "penne alla vodka", pct: 7, aliases: ["vodka pasta", "vodka sauce"] }, { text: "ravioli", pct: 6 } ] },
    { id: "fruit", prompt: "Your favorite fruit",
      answers: [ { text: "strawberries", pct: 18, aliases: ["strawberry"] }, { text: "mango", pct: 13 }, { text: "watermelon", pct: 12 }, { text: "grapes", pct: 9 }, { text: "pineapple", pct: 7 }, { text: "bananas", pct: 7, aliases: ["banana"] } ] },
    { id: "soda", prompt: "Your soda",
      answers: [ { text: "coke", pct: 32, aliases: ["coca cola", "coca-cola", "diet coke"] }, { text: "dr pepper", pct: 16 }, { text: "sprite", pct: 12 }, { text: "pepsi", pct: 9 }, { text: "i don't drink soda", pct: 8, aliases: ["none", "water"] }, { text: "root beer", pct: 6 } ] },
    { id: "gamechar", prompt: "Your favorite video game character",
      answers: [ { text: "mario", pct: 22 }, { text: "link", pct: 9 }, { text: "sonic", pct: 8 }, { text: "master chief", pct: 6 }, { text: "kirby", pct: 6 }, { text: "pikachu", pct: 5 } ] },
    { id: "bestsubject", prompt: "Your best subject in school",
      answers: [ { text: "english", pct: 22, aliases: ["reading", "writing"] }, { text: "math", pct: 20 }, { text: "art", pct: 14 }, { text: "history", pct: 13 }, { text: "science", pct: 10, aliases: ["biology"] }, { text: "gym", pct: 8, aliases: ["pe"] } ] },
    { id: "moviesnack", prompt: "Your movie theater snack",
      answers: [ { text: "popcorn", pct: 52 }, { text: "candy", pct: 14 }, { text: "nachos", pct: 8 }, { text: "a soda", pct: 5, aliases: ["soda", "icee"] }, { text: "sour patch kids", pct: 5, aliases: ["sour patch"] }, { text: "m&m's", pct: 4, aliases: ["m&ms"] } ] },
    { id: "takeout", prompt: "Your go-to takeout",
      answers: [ { text: "pizza", pct: 26 }, { text: "chinese", pct: 22, aliases: ["chinese food"] }, { text: "mexican", pct: 12, aliases: ["tacos", "burritos"] }, { text: "sushi", pct: 10 }, { text: "thai", pct: 7, aliases: ["pad thai"] }, { text: "burgers", pct: 6 } ] },
    { id: "shoes", prompt: "The shoes you wear the most",
      answers: [ { text: "sneakers", pct: 40, aliases: ["nikes", "air force 1s", "running shoes"] }, { text: "crocs", pct: 10 }, { text: "slides", pct: 8, aliases: ["sandals"] }, { text: "vans", pct: 7 }, { text: "converse", pct: 7 }, { text: "boots", pct: 6 } ] },
    { id: "kidfood", prompt: "Your favorite food as a kid",
      answers: [ { text: "mac and cheese", pct: 26, aliases: ["kraft mac and cheese"] }, { text: "chicken nuggets", pct: 22, aliases: ["nuggets", "dino nuggets"] }, { text: "pizza", pct: 18 }, { text: "pb&j", pct: 8, aliases: ["peanut butter and jelly"] }, { text: "hot dogs", pct: 6 }, { text: "spaghetti", pct: 5 } ] },
    { id: "toy", prompt: "The toy you loved most as a kid",
      answers: [ { text: "legos", pct: 22, aliases: ["lego"] }, { text: "a stuffed animal", pct: 12, aliases: ["teddy bear", "stuffed animal"] }, { text: "barbies", pct: 12, aliases: ["barbie"] }, { text: "hot wheels", pct: 10 }, { text: "a nintendo ds", pct: 6, aliases: ["ds"] }, { text: "beyblades", pct: 5, aliases: ["beyblade"] } ] },
    { id: "phonegame", prompt: "The game you play on your phone",
      answers: [ { text: "none", pct: 16, aliases: ["nothing", "i don't"] }, { text: "candy crush", pct: 12 }, { text: "wordle", pct: 10 }, { text: "subway surfers", pct: 6 }, { text: "clash royale", pct: 6, aliases: ["clash of clans"] }, { text: "roblox", pct: 5 } ] },
    { id: "emoji", prompt: "The emoji you use most",
      answers: [ { text: "😂", pct: 34, aliases: ["laughing", "crying laughing", "laughing emoji"] }, { text: "💀", pct: 22, aliases: ["skull"] }, { text: "😭", pct: 16, aliases: ["crying", "sobbing"] }, { text: "❤️", pct: 8, aliases: ["heart"] }, { text: "👍", pct: 5, aliases: ["thumbs up"] }, { text: "🙏", pct: 4, aliases: ["praying"] } ] },
    { id: "comedy", prompt: "Your favorite comedy movie",
      answers: [ { text: "superbad", pct: 12 }, { text: "step brothers", pct: 11, aliases: ["stepbrothers"] }, { text: "the hangover", pct: 9, aliases: ["hangover"] }, { text: "mean girls", pct: 7 }, { text: "anchorman", pct: 7 }, { text: "21 jump street", pct: 5, aliases: ["jump street"] } ] },
    { id: "cereal", prompt: "Your cereal",
      answers: [ { text: "cinnamon toast crunch", pct: 22, aliases: ["ctc", "cinnamon toast"] }, { text: "frosted flakes", pct: 12 }, { text: "lucky charms", pct: 11 }, { text: "honey nut cheerios", pct: 10, aliases: ["cheerios"] }, { text: "froot loops", pct: 8, aliases: ["fruit loops"] }, { text: "reese's puffs", pct: 7, aliases: ["reeses puffs"] } ] },
    { id: "candy", prompt: "Your favorite candy",
      answers: [ { text: "reese's", pct: 22, aliases: ["reeses", "peanut butter cups"] }, { text: "snickers", pct: 12 }, { text: "kit kat", pct: 11, aliases: ["kitkat"] }, { text: "sour patch kids", pct: 9, aliases: ["sour patch"] }, { text: "skittles", pct: 8 }, { text: "m&m's", pct: 7, aliases: ["m&ms"] } ] },
    { id: "karaoke", prompt: "Your go-to karaoke song",
      answers: [ { text: "don't stop believin'", pct: 18, aliases: ["dont stop believing", "journey"] }, { text: "bohemian rhapsody", pct: 14, aliases: ["queen"] }, { text: "mr. brightside", pct: 9, aliases: ["mr brightside"] }, { text: "sweet caroline", pct: 8 }, { text: "i want it that way", pct: 6, aliases: ["backstreet boys"] }, { text: "wonderwall", pct: 5, aliases: ["oasis"] } ] },
    { id: "chips", prompt: "The chips you'd die for",
      answers: [ { text: "doritos", pct: 22, aliases: ["cool ranch", "nacho cheese"] }, { text: "hot cheetos", pct: 14, aliases: ["flamin hot cheetos", "cheetos"] }, { text: "lay's", pct: 12, aliases: ["lays"] }, { text: "pringles", pct: 10 }, { text: "takis", pct: 9 }, { text: "sun chips", pct: 5, aliases: ["sunchips"] } ] },
    { id: "drink", prompt: "What you drink at a party",
      answers: [ { text: "beer", pct: 22, aliases: ["beers"] }, { text: "vodka", pct: 13, aliases: ["shots", "vodka cran"] }, { text: "tequila", pct: 12, aliases: ["margarita", "marg"] }, { text: "white claw", pct: 10, aliases: ["seltzer", "hard seltzer"] }, { text: "water", pct: 7 }, { text: "soda", pct: 5, aliases: ["coke", "sprite"] } ] },
    { id: "car", prompt: "Your dream car",
      answers: [ { text: "lamborghini", pct: 15, aliases: ["lambo"] }, { text: "porsche 911", pct: 11, aliases: ["porsche", "911"] }, { text: "tesla", pct: 10, aliases: ["model s", "model 3", "cybertruck"] }, { text: "ferrari", pct: 9 }, { text: "g-wagon", pct: 7, aliases: ["g wagon"] }, { text: "mustang", pct: 6, aliases: ["ford mustang"] } ] },
    { id: "icecream", prompt: "Your ice cream flavor",
      answers: [ { text: "cookie dough", pct: 15 }, { text: "cookies and cream", pct: 14, aliases: ["cookies n cream", "oreo"] }, { text: "chocolate", pct: 13 }, { text: "mint chocolate chip", pct: 12, aliases: ["mint chip", "mint"] }, { text: "vanilla", pct: 10 }, { text: "strawberry", pct: 5 } ] },
    { id: "pokemon", prompt: "Your favorite Pokémon",
      answers: [ { text: "pikachu", pct: 18 }, { text: "charizard", pct: 14 }, { text: "eevee", pct: 9 }, { text: "gengar", pct: 8 }, { text: "mewtwo", pct: 6 }, { text: "snorlax", pct: 5 } ] },
    { id: "snooze", prompt: "How many times you hit snooze",
      answers: [ { text: "never", pct: 24, aliases: ["0", "zero", "none"] }, { text: "once", pct: 18, aliases: ["1", "one"] }, { text: "twice", pct: 14, aliases: ["2", "two"] }, { text: "3 times", pct: 12, aliases: ["3", "three"] }, { text: "too many", pct: 10, aliases: ["a lot", "like 10"] }, { text: "5 times", pct: 6, aliases: ["5", "five"] } ] },
    { id: "morning", prompt: "First thing you do in the morning",
      answers: [ { text: "check my phone", pct: 48, aliases: ["phone", "scroll", "tiktok"] }, { text: "pee", pct: 18, aliases: ["bathroom", "toilet"] }, { text: "brush my teeth", pct: 8, aliases: ["teeth"] }, { text: "make coffee", pct: 7, aliases: ["coffee"] }, { text: "hit snooze", pct: 6, aliases: ["snooze"] }, { text: "shower", pct: 4 } ] },
    { id: "fridge", prompt: "Something always in your fridge",
      answers: [ { text: "eggs", pct: 18 }, { text: "milk", pct: 16 }, { text: "cheese", pct: 9 }, { text: "ketchup", pct: 9 }, { text: "leftovers", pct: 8 }, { text: "water", pct: 6, aliases: ["water bottles"] } ] },
    { id: "carmusic", prompt: "What you listen to in the car",
      answers: [ { text: "music", pct: 42, aliases: ["spotify", "my playlist", "songs"] }, { text: "podcasts", pct: 18, aliases: ["podcast"] }, { text: "the radio", pct: 14, aliases: ["radio"] }, { text: "nothing", pct: 6, aliases: ["silence"] }, { text: "audiobooks", pct: 5, aliases: ["audiobook"] }, { text: "true crime", pct: 3 } ] },
    { id: "bedtime", prompt: "What time you actually go to bed",
      answers: [ { text: "midnight", pct: 26, aliases: ["12", "12am"] }, { text: "11pm", pct: 22, aliases: ["11"] }, { text: "1am", pct: 16, aliases: ["1"] }, { text: "10pm", pct: 10, aliases: ["10"] }, { text: "2am", pct: 9, aliases: ["2"] }, { text: "3am", pct: 5, aliases: ["3"] } ] },
    { id: "showerlen", prompt: "How long your showers are",
      answers: [ { text: "10 minutes", pct: 28, aliases: ["10", "10 min"] }, { text: "15 minutes", pct: 20, aliases: ["15"] }, { text: "5 minutes", pct: 14, aliases: ["5"] }, { text: "20 minutes", pct: 12, aliases: ["20"] }, { text: "30 minutes", pct: 8, aliases: ["30", "half an hour"] }, { text: "an hour", pct: 4, aliases: ["1 hour"] } ] },
    { id: "morningdrink", prompt: "What you drink first thing in the morning",
      answers: [ { text: "coffee", pct: 46 }, { text: "water", pct: 30 }, { text: "tea", pct: 8 }, { text: "an energy drink", pct: 5, aliases: ["energy drink", "monster", "red bull", "celsius"] }, { text: "orange juice", pct: 4, aliases: ["oj", "juice"] }, { text: "soda", pct: 3 } ] },
    { id: "workbg", prompt: "What's playing while you work",
      answers: [ { text: "music", pct: 34, aliases: ["spotify", "lofi"] }, { text: "nothing", pct: 12, aliases: ["silence"] }, { text: "youtube", pct: 16 }, { text: "a podcast", pct: 10, aliases: ["podcasts"] }, { text: "the office", pct: 8 }, { text: "a tv show", pct: 6, aliases: ["tv", "netflix"] } ] },
    { id: "momcontact", prompt: "What your mom is saved as in your phone",
      answers: [ { text: "mom", pct: 62, aliases: ["mommy"] }, { text: "mama", pct: 8 }, { text: "mother", pct: 7 }, { text: "her first name", pct: 6, aliases: ["her name", "name"] }, { text: "ma", pct: 5 }, { text: "mum", pct: 3 } ] },
    { id: "lunch", prompt: "What you had for lunch yesterday",
      answers: [ { text: "a sandwich", pct: 20, aliases: ["sandwich"] }, { text: "leftovers", pct: 14 }, { text: "a salad", pct: 10, aliases: ["salad"] }, { text: "nothing", pct: 8, aliases: ["skipped it", "didn't eat"] }, { text: "pizza", pct: 7 }, { text: "chicken", pct: 6 } ] },
    { id: "messy", prompt: "The messiest spot you own",
      answers: [ { text: "my room", pct: 22, aliases: ["bedroom"] }, { text: "the kitchen", pct: 18, aliases: ["kitchen"] }, { text: "my car", pct: 14, aliases: ["car"] }, { text: "my closet", pct: 10, aliases: ["closet"] }, { text: "my desk", pct: 9, aliases: ["desk"] }, { text: "my junk drawer", pct: 6, aliases: ["junk drawer"] } ] },
    { id: "commute", prompt: "How you got around today",
      answers: [ { text: "drove", pct: 56, aliases: ["car", "my car", "driving"] }, { text: "walked", pct: 14, aliases: ["walking"] }, { text: "bus", pct: 8 }, { text: "train", pct: 6, aliases: ["subway", "metro"] }, { text: "uber", pct: 4, aliases: ["lyft"] }, { text: "bike", pct: 4, aliases: ["biked"] } ] },
    { id: "pet", prompt: "The pet you have (or want)",
      answers: [ { text: "a dog", pct: 52, aliases: ["dog", "dogs"] }, { text: "a cat", pct: 26, aliases: ["cat", "cats"] }, { text: "fish", pct: 5 }, { text: "a hamster", pct: 3, aliases: ["hamster"] }, { text: "a bird", pct: 3, aliases: ["bird", "parrot"] }, { text: "a snake", pct: 2, aliases: ["snake"] } ] },
    { id: "saturday", prompt: "What you did last Saturday",
      answers: [ { text: "nothing", pct: 18, aliases: ["slept", "rotted", "chilled"] }, { text: "went out", pct: 12, aliases: ["party", "bar", "partied"] }, { text: "worked", pct: 12, aliases: ["work"] }, { text: "hung out with friends", pct: 10, aliases: ["friends"] }, { text: "watched tv", pct: 8, aliases: ["netflix"] }, { text: "chores", pct: 7, aliases: ["cleaned", "laundry"] } ] },
    { id: "phonecolor", prompt: "What color your phone case is",
      answers: [ { text: "black", pct: 40 }, { text: "clear", pct: 14, aliases: ["clear case", "no case"] }, { text: "white", pct: 10 }, { text: "blue", pct: 10 }, { text: "pink", pct: 9 }, { text: "purple", pct: 6 } ] },
    { id: "hair", prompt: "Your hair color",
      answers: [ { text: "brown", pct: 48, aliases: ["brunette"] }, { text: "black", pct: 18 }, { text: "blonde", pct: 18, aliases: ["blond"] }, { text: "dyed", pct: 6, aliases: ["dyed it"] }, { text: "red", pct: 4, aliases: ["ginger"] }, { text: "bald", pct: 3, aliases: ["none"] } ] },
    { id: "timesink", prompt: "The app you waste the most time on",
      answers: [ { text: "tiktok", pct: 46, aliases: ["tik tok"] }, { text: "instagram", pct: 18, aliases: ["insta", "ig", "reels"] }, { text: "youtube", pct: 14, aliases: ["yt shorts"] }, { text: "reddit", pct: 7 }, { text: "snapchat", pct: 5, aliases: ["snap"] }, { text: "x", pct: 4, aliases: ["twitter"] } ] },
    { id: "cook", prompt: "The one meal you can actually cook",
      answers: [ { text: "pasta", pct: 30, aliases: ["spaghetti"] }, { text: "eggs", pct: 14, aliases: ["scrambled eggs"] }, { text: "tacos", pct: 10 }, { text: "grilled cheese", pct: 9 }, { text: "stir fry", pct: 6 }, { text: "ramen", pct: 6, aliases: ["instant ramen", "noodles"] } ] },
    { id: "worstgift", prompt: "The worst gift you've ever gotten",
      answers: [ { text: "socks", pct: 22 }, { text: "a candle", pct: 10, aliases: ["candle", "candles"] }, { text: "clothes that didn't fit", pct: 8, aliases: ["clothes", "a sweater"] }, { text: "a gift card", pct: 6, aliases: ["gift card"] }, { text: "nothing", pct: 5 }, { text: "coal", pct: 4 } ] },
    { id: "cancel", prompt: "Your excuse to cancel plans",
      answers: [ { text: "i'm sick", pct: 26, aliases: ["sick", "not feeling well"] }, { text: "something came up", pct: 18 }, { text: "i'm tired", pct: 14, aliases: ["tired"] }, { text: "work", pct: 12, aliases: ["i have to work"] }, { text: "family stuff", pct: 8, aliases: ["family"] }, { text: "i forgot", pct: 5, aliases: ["forgot"] } ] },
    { id: "wifi", prompt: "What you'd name your wifi",
      answers: [ { text: "fbi surveillance van", pct: 22, aliases: ["fbi van", "fbi"] }, { text: "pretty fly for a wifi", pct: 14 }, { text: "my last name", pct: 10, aliases: ["last name"] }, { text: "get off my wifi", pct: 8 }, { text: "the lan before time", pct: 5 }, { text: "hide yo kids hide yo wifi", pct: 5 } ] },
    { id: "friendsname", prompt: "What your friends call you",
      answers: [ { text: "my name", pct: 46, aliases: ["name", "my first name"] }, { text: "a nickname", pct: 20, aliases: ["nickname"] }, { text: "my last name", pct: 7, aliases: ["last name"] }, { text: "bro", pct: 8, aliases: ["bruh"] }, { text: "dude", pct: 5 }, { text: "mom", pct: 3, aliases: ["the mom friend"] } ] },
    { id: "tattoo", prompt: "The tattoo you have (or would get)",
      answers: [ { text: "none", pct: 30, aliases: ["no tattoos", "nothing", "i don't"] }, { text: "a flower", pct: 10, aliases: ["flower", "rose"] }, { text: "a family name", pct: 8, aliases: ["my kids names", "name"] }, { text: "a quote", pct: 8, aliases: ["quote"] }, { text: "an animal", pct: 6, aliases: ["animal"] }, { text: "a date", pct: 5, aliases: ["date"] } ] },
    { id: "firstcar", prompt: "Your first car",
      answers: [ { text: "honda civic", pct: 18, aliases: ["civic"] }, { text: "toyota corolla", pct: 14, aliases: ["corolla"] }, { text: "a hand-me-down", pct: 8, aliases: ["my parents old car", "hand me down"] }, { text: "toyota camry", pct: 8, aliases: ["camry"] }, { text: "a jeep", pct: 8, aliases: ["jeep", "wrangler"] }, { text: "i don't have one", pct: 6, aliases: ["none", "no car"] } ] },
    { id: "lifegrade", prompt: "The grade you'd give your life right now",
      answers: [ { text: "b", pct: 30, aliases: ["b-"] }, { text: "c", pct: 26, aliases: ["c+", "c-"] }, { text: "a", pct: 12, aliases: ["a-"] }, { text: "d", pct: 10 }, { text: "b+", pct: 8 }, { text: "f", pct: 6 } ] },
    { id: "vacation", prompt: "Where you'd go on vacation tomorrow",
      answers: [ { text: "japan", pct: 18, aliases: ["tokyo"] }, { text: "hawaii", pct: 14 }, { text: "italy", pct: 12, aliases: ["rome"] }, { text: "paris", pct: 9, aliases: ["france"] }, { text: "the beach", pct: 7, aliases: ["beach"] }, { text: "greece", pct: 7 } ] },
    { id: "livewhere", prompt: "Where you'd live if money didn't matter",
      answers: [ { text: "a beach house", pct: 16, aliases: ["beach", "on the beach"] }, { text: "new york", pct: 12, aliases: ["nyc"] }, { text: "california", pct: 10, aliases: ["la", "los angeles"] }, { text: "japan", pct: 8, aliases: ["tokyo"] }, { text: "italy", pct: 7 }, { text: "hawaii", pct: 6 } ] },
    { id: "owl", prompt: "Morning person or night owl",
      answers: [ { text: "night owl", pct: 64, aliases: ["night"] }, { text: "morning person", pct: 30, aliases: ["morning"] }, { text: "neither", pct: 6, aliases: ["both"] } ] },
    { id: "textback", prompt: "How long you take to text back",
      answers: [ { text: "instantly", pct: 22, aliases: ["right away", "immediately"] }, { text: "a few minutes", pct: 20, aliases: ["minutes"] }, { text: "days", pct: 16, aliases: ["never", "a week"] }, { text: "an hour", pct: 14, aliases: ["1 hour"] }, { text: "a few hours", pct: 12, aliases: ["hours"] }, { text: "depends who it is", pct: 10, aliases: ["depends"] } ] },
    { id: "dinner", prompt: "What you had for dinner last night",
      answers: [ { text: "chicken", pct: 22 }, { text: "pasta", pct: 14, aliases: ["spaghetti"] }, { text: "pizza", pct: 12 }, { text: "leftovers", pct: 8 }, { text: "tacos", pct: 8 }, { text: "a burger", pct: 6, aliases: ["burger", "burgers"] } ] },
    { id: "laundry", prompt: "How long clean laundry sits before you fold it",
      answers: [ { text: "a week", pct: 22, aliases: ["1 week"] }, { text: "a few days", pct: 20, aliases: ["days"] }, { text: "never", pct: 18, aliases: ["i don't fold", "i don't"] }, { text: "same day", pct: 16, aliases: ["right away"] }, { text: "a day", pct: 10, aliases: ["1 day"] }, { text: "forever", pct: 8 } ] },
    { id: "bored", prompt: "What you do when you're bored",
      answers: [ { text: "scroll on my phone", pct: 44, aliases: ["phone", "tiktok", "scroll"] }, { text: "sleep", pct: 12, aliases: ["nap"] }, { text: "eat", pct: 10, aliases: ["snack"] }, { text: "play video games", pct: 10, aliases: ["games", "video games"] }, { text: "watch tv", pct: 8, aliases: ["netflix"] }, { text: "text someone", pct: 4, aliases: ["text"] } ] },
    { id: "dreamjob", prompt: "Your dream job right now",
      answers: [ { text: "not working", pct: 14, aliases: ["retired", "nothing", "rich"] }, { text: "influencer", pct: 6, aliases: ["youtuber", "streamer"] }, { text: "doctor", pct: 6 }, { text: "game designer", pct: 5, aliases: ["game dev"] }, { text: "travel blogger", pct: 5, aliases: ["travel"] }, { text: "ceo", pct: 5, aliases: ["my own business", "boss"] } ] },
    { id: "sleeppos", prompt: "How you sleep",
      answers: [ { text: "on my side", pct: 52, aliases: ["side"] }, { text: "on my stomach", pct: 20, aliases: ["stomach"] }, { text: "on my back", pct: 18, aliases: ["back"] }, { text: "starfish", pct: 6, aliases: ["spread out"] }, { text: "curled up", pct: 4, aliases: ["fetal position"] } ] },
    { id: "skill", prompt: "A skill you're weirdly good at",
      answers: [ { text: "procrastinating", pct: 9, aliases: ["procrastination"] }, { text: "parallel parking", pct: 8, aliases: ["parking"] }, { text: "remembering lyrics", pct: 8, aliases: ["lyrics", "singing"] }, { text: "cooking", pct: 7 }, { text: "video games", pct: 7, aliases: ["gaming"] }, { text: "sleeping", pct: 6, aliases: ["napping"] } ] },
    { id: "hatefood", prompt: "The food you refuse to eat",
      answers: [ { text: "mushrooms", pct: 14, aliases: ["mushroom"] }, { text: "olives", pct: 12, aliases: ["olive"] }, { text: "brussels sprouts", pct: 8 }, { text: "seafood", pct: 8, aliases: ["fish"] }, { text: "cilantro", pct: 7 }, { text: "liver", pct: 6 } ] },
    { id: "chore", prompt: "The chore you hate most",
      answers: [ { text: "dishes", pct: 32, aliases: ["doing the dishes"] }, { text: "laundry", pct: 20 }, { text: "cleaning the bathroom", pct: 16, aliases: ["bathroom", "toilet"] }, { text: "vacuuming", pct: 8, aliases: ["vacuum"] }, { text: "taking out the trash", pct: 7, aliases: ["trash"] }, { text: "folding clothes", pct: 6, aliases: ["folding"] } ] },
    { id: "birthday", prompt: "How you'd spend your birthday",
      answers: [ { text: "dinner with friends", pct: 24, aliases: ["dinner", "friends"] }, { text: "a party", pct: 14, aliases: ["party"] }, { text: "nothing", pct: 10, aliases: ["nothing special"] }, { text: "traveling", pct: 8, aliases: ["trip", "vacation"] }, { text: "sleeping in", pct: 6, aliases: ["sleep"] }, { text: "alone", pct: 6, aliases: ["by myself"] } ] },
    { id: "latesnack", prompt: "Your 2am snack",
      answers: [ { text: "cereal", pct: 16 }, { text: "chips", pct: 14 }, { text: "ice cream", pct: 14 }, { text: "leftovers", pct: 10 }, { text: "nothing", pct: 8, aliases: ["i'm asleep"] }, { text: "cheese", pct: 6 } ] },
    { id: "alone", prompt: "Where you go to be alone",
      answers: [ { text: "my room", pct: 34, aliases: ["bedroom", "bed"] }, { text: "my car", pct: 22, aliases: ["car"] }, { text: "the bathroom", pct: 14, aliases: ["bathroom"] }, { text: "outside", pct: 8, aliases: ["a walk", "walk"] }, { text: "the shower", pct: 6, aliases: ["shower"] }, { text: "the gym", pct: 4, aliases: ["gym"] } ] },
    { id: "fire", prompt: "The first thing you grab in a fire",
      answers: [ { text: "my phone", pct: 30, aliases: ["phone"] }, { text: "my pet", pct: 24, aliases: ["dog", "cat", "my dog", "my cat"] }, { text: "photos", pct: 7, aliases: ["pictures"] }, { text: "my family", pct: 8, aliases: ["family", "kids"] }, { text: "my wallet", pct: 6, aliases: ["wallet"] }, { text: "my laptop", pct: 5, aliases: ["laptop"] } ] },
    { id: "impulse", prompt: "The last thing you impulse bought",
      answers: [ { text: "clothes", pct: 22, aliases: ["a shirt", "shoes"] }, { text: "food", pct: 14, aliases: ["takeout", "doordash"] }, { text: "amazon stuff", pct: 8, aliases: ["amazon"] }, { text: "a video game", pct: 7, aliases: ["game"] }, { text: "makeup", pct: 6 }, { text: "concert tickets", pct: 4, aliases: ["tickets"] } ] },
    { id: "groupchat", prompt: "What your group chat is mostly",
      answers: [ { text: "memes", pct: 30, aliases: ["tiktoks", "reels"] }, { text: "making plans that never happen", pct: 16, aliases: ["plans"] }, { text: "gossip", pct: 14, aliases: ["drama", "tea"] }, { text: "complaining", pct: 10 }, { text: "dead", pct: 10, aliases: ["nothing", "silence"] }, { text: "sports", pct: 6 } ] },
    { id: "excusework", prompt: "How you'd call in sick",
      answers: [ { text: "i'm sick", pct: 30, aliases: ["sick"] }, { text: "stomach bug", pct: 18, aliases: ["food poisoning", "stomach"] }, { text: "migraine", pct: 10, aliases: ["headache"] }, { text: "family emergency", pct: 10, aliases: ["family"] }, { text: "i just wouldn't show up", pct: 6, aliases: ["no call no show", "ghost"] }, { text: "covid", pct: 5 } ] },
    { id: "nap", prompt: "How long your naps are",
      answers: [ { text: "an hour", pct: 24, aliases: ["1 hour"] }, { text: "20 minutes", pct: 18, aliases: ["20", "power nap"] }, { text: "30 minutes", pct: 16, aliases: ["30", "half an hour"] }, { text: "3 hours", pct: 10, aliases: ["hours", "3"] }, { text: "i don't nap", pct: 14, aliases: ["never", "no naps"] }, { text: "2 hours", pct: 10, aliases: ["2"] } ] },
    { id: "hometown", prompt: "What you'd miss most about home",
      answers: [ { text: "my family", pct: 30, aliases: ["family", "mom", "parents"] }, { text: "the food", pct: 20, aliases: ["food", "mom's cooking"] }, { text: "my friends", pct: 14, aliases: ["friends"] }, { text: "my bed", pct: 10, aliases: ["bed"] }, { text: "my dog", pct: 8, aliases: ["dog", "pet"] }, { text: "nothing", pct: 6 } ] },
    { id: "headphones", prompt: "Your headphones",
      answers: [ { text: "airpods", pct: 44, aliases: ["air pods", "airpods pro"] }, { text: "wired ones", pct: 12, aliases: ["wired", "earbuds"] }, { text: "beats", pct: 10 }, { text: "sony", pct: 8, aliases: ["sony xm5"] }, { text: "airpods max", pct: 6 }, { text: "none", pct: 4 } ] },
    { id: "celebmeet", prompt: "The celebrity you'd want to meet",
      answers: [ { text: "taylor swift", pct: 10, aliases: ["taylor"] }, { text: "the rock", pct: 9, aliases: ["dwayne johnson"] }, { text: "keanu reeves", pct: 8, aliases: ["keanu"] }, { text: "zendaya", pct: 6 }, { text: "ryan reynolds", pct: 6 }, { text: "lebron james", pct: 5, aliases: ["lebron"] } ] },
    { id: "mood", prompt: "Your mood most days",
      answers: [ { text: "tired", pct: 34, aliases: ["exhausted", "sleepy"] }, { text: "chill", pct: 16, aliases: ["fine", "ok"] }, { text: "stressed", pct: 14, aliases: ["anxious"] }, { text: "hungry", pct: 10 }, { text: "happy", pct: 10, aliases: ["good"] }, { text: "annoyed", pct: 6, aliases: ["grumpy"] } ] },
    { id: "screen", prompt: "Your daily screen time",
      answers: [ { text: "6 hours", pct: 20, aliases: ["6"] }, { text: "4 hours", pct: 16, aliases: ["4"] }, { text: "8 hours", pct: 14, aliases: ["8"] }, { text: "i don't want to know", pct: 14, aliases: ["too much", "a lot"] }, { text: "10 hours", pct: 10, aliases: ["10"] }, { text: "2 hours", pct: 8, aliases: ["2"] } ] }
  ],

  // ---------- Daily schedule ----------
  // Each line is one day: 5 prompt ids. Days repeat from the top when they run out.
  // Easy one first, worst one last.
  // One row per day, in order. After the last day it loops back to day 1.
  days: [
    ["horror", "home", "fastfood", "kidjob", "excuse"],
    ["comfort", "coffee", "hero", "wallpaper", "leaveparty"],
    ["animated", "subject", "topping", "cantsleep", "crush"],
    ["videogame", "million", "house", "bedapp", "dogname"],
    ["season", "morning", "bestsubject", "groupchat", "hair"],
    ["icecream", "textback", "color", "fire", "lifegrade"],
    ["pasta", "momcontact", "villain", "alone", "hatefood"],
    ["soda", "carmusic", "shoes", "latesnack", "screen"],
    ["snack", "nap", "toy", "dreamjob", "worstgift"],
    ["comedy", "friendsname", "breakfast", "sleeppos", "chore"],
    ["car", "firstcar", "boardgame", "laundry", "vacation"],
    ["disney", "headphones", "marvel", "fear", "livewhere"],
    ["kidfood", "decade", "youtuber", "lunch", "wifi"],
    ["sandwich", "saturday", "holiday", "hometown", "workbg"],
    ["phonegame", "impulse", "pokemon", "timesink", "celebmeet"],
    ["candy", "birthday", "emoji", "excusework", "bedtime"],
    ["artist", "dinner", "starbucks", "messy", "mood"],
    ["drink", "showerlen", "binge", "fridge", "snooze"],
    ["sitcomchar", "bored", "gamechar", "cancel", "phonecolor"],
    ["animal", "morningdrink", "chips", "skill", "cook"],
    ["sport", "commute", "moviesnack", "owl", "tattoo"],
    ["cereal", "pet", "scifi", "romcom", "fruit"],
    ["actionmovie", "restaurant", "takeout", "condiment", "dessert"]
  ]
};
