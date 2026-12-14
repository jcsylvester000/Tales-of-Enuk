/**
 * The Language of Enuk (/language). Source: the Enukar Language Bible v1.0 (DEC-137,
 * 7 - Documentation/Enuk/Lore/Enukar/) and its data file data/lore/enukar_lexicon.json. Owner read-through is open
 * (Q-153), so everything here is labelled "work in progress" on the page.
 *
 * Picked for the public site: sounds, the Talri alphabet, everyday phrases, the twelve-count, the calendar,
 * proverbs, a lullaby and the meanings of the heroes' and towns' names. Left in the book: the sacred texts, the
 * history of the language, and anything about what the old words can or cannot do. Two phrase notes and two month
 * notes are shortened for the same reason.
 */

export type Family = "vowel" | "lips" | "teeth" | "throat" | "palate";

export interface Letter {
  key: string; // what you type (th, sh and ch are single letters)
  name: string; // the letter's Enukar name
  meaning: string; // what that name-word means
  sound: string;
  family: Family;
}

export const LETTERS: Letter[] = [
  {
    key: "a",
    name: "ai",
    meaning: "",
    sound: "a as in father",
    family: "vowel",
  },
  {
    key: "e",
    name: "esh",
    meaning: "",
    sound: "e as in bed",
    family: "vowel",
  },
  {
    key: "i",
    name: "iv",
    meaning: "",
    sound: "i as in machine",
    family: "vowel",
  },
  {
    key: "o",
    name: "ol",
    meaning: "he",
    sound: "o as in more",
    family: "vowel",
  },
  {
    key: "u",
    name: "ur",
    meaning: "more (before an adjective)",
    sound: "u as in rule",
    family: "vowel",
  },
  {
    key: "p",
    name: "pel",
    meaning: "",
    sound: "p",
    family: "lips",
  },
  {
    key: "b",
    name: "bar",
    meaning: "stone",
    sound: "b",
    family: "lips",
  },
  {
    key: "m",
    name: "mar",
    meaning: "sea",
    sound: "m",
    family: "lips",
  },
  {
    key: "f",
    name: "fen",
    meaning: "",
    sound: "f",
    family: "lips",
  },
  {
    key: "v",
    name: "vael",
    meaning: "void",
    sound: "v",
    family: "lips",
  },
  {
    key: "t",
    name: "tal",
    meaning: "only",
    sound: "t",
    family: "teeth",
  },
  {
    key: "d",
    name: "dor",
    meaning: "tree",
    sound: "d",
    family: "teeth",
  },
  {
    key: "n",
    name: "nahd",
    meaning: "vigil",
    sound: "n",
    family: "teeth",
  },
  {
    key: "s",
    name: "sol",
    meaning: "light",
    sound: "s as in sun",
    family: "teeth",
  },
  {
    key: "z",
    name: "zen",
    meaning: "",
    sound: "z",
    family: "teeth",
  },
  {
    key: "th",
    name: "thal",
    meaning: "anchor",
    sound: "th as in thin",
    family: "teeth",
  },
  {
    key: "l",
    name: "luma",
    meaning: "moon",
    sound: "l",
    family: "teeth",
  },
  {
    key: "r",
    name: "rhog",
    meaning: "frost",
    sound: "a quick tapped r",
    family: "teeth",
  },
  {
    key: "k",
    name: "kor",
    meaning: "heart",
    sound: "k",
    family: "throat",
  },
  {
    key: "g",
    name: "gyv",
    meaning: "gift",
    sound: "g as in go",
    family: "throat",
  },
  {
    key: "ch",
    name: "chrai",
    meaning: "time",
    sound: "ch as in loch",
    family: "throat",
  },
  {
    key: "h",
    name: "hel",
    meaning: "child",
    sound: "h",
    family: "throat",
  },
  {
    key: "y",
    name: "yer",
    meaning: "to open",
    sound: "y as in yes",
    family: "palate",
  },
  {
    key: "sh",
    name: "shev",
    meaning: "eye",
    sound: "sh as in ship",
    family: "palate",
  },
];

export type PhraseCat = "greetings" | "learning" | "road" | "market" | "friends" | "battle";

export const PHRASE_CATS: { id: PhraseCat; label: string }[] = [
  { id: "greetings", label: "Hello & thanks" },
  { id: "learning", label: "Learning the old tongue" },
  { id: "road", label: "On the road" },
  { id: "market", label: "At the market" },
  { id: "friends", label: "Friends & feelings" },
  { id: "battle", label: "In battle" },
];

export interface Phrase {
  cat: PhraseCat;
  enukar: string;
  literal: string; // word by word
  english: string;
  note: string;
}

export const PHRASES: Phrase[] = [
  {
    cat: "greetings",
    enukar: "Solve!",
    literal: "light-to",
    english: "Hello!",
    note: 'Literally "light to you"; the everyday greeting everywhere in Enuk.',
  },
  {
    cat: "greetings",
    enukar: "Solve, teli!",
    literal: "light-to, friend",
    english: "Hello, friend!",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Daisol bon!",
    literal: "morning good",
    english: "Good morning!",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Vesp bon!",
    literal: "evening good",
    english: "Good evening!",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Lumeth bon!",
    literal: "night good",
    english: "Good night!",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Vasolka!",
    literal: "go-light-with",
    english: "Goodbye!",
    note: '"Go with light." Answer: Sol aun! ("Light forever!")',
  },
  {
    cat: "greetings",
    enukar: "Sol aun!",
    literal: "light always",
    english: "Light forever!",
    note: "Reply to vasolka; also the priests' blessing.",
  },
  {
    cat: "greetings",
    enukar: "Gyvan.",
    literal: "gift-of",
    english: "Thank you.",
    note: '"Of the gift": every kindness is a small gift.',
  },
  {
    cat: "greetings",
    enukar: "Gyvan ish.",
    literal: "gift-of truly",
    english: "Thank you very much.",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Pras.",
    literal: "please",
    english: "Please.",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Dravo.",
    literal: "sorry",
    english: "Sorry. / Forgive me.",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Yu. / Nai.",
    literal: "yes / no",
    english: "Yes. / No.",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Shi kesra?",
    literal: "you how",
    english: "How are you?",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Na bon, gyvan. E shi?",
    literal: "I good, thanks. and you",
    english: "I'm well, thanks. And you?",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Na kosh.",
    literal: "I tired",
    english: "I'm tired.",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Mot lumi!",
    literal: "meeting glad",
    english: "Nice to meet you!",
    note: "A fixed expression.",
  },
  {
    cat: "greetings",
    enukar: "Shin tav kesh?",
    literal: "your name what",
    english: "What is your name?",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Nan tav Malakor.",
    literal: "my name Malakor",
    english: "My name is Malakor.",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Na Malakor.",
    literal: "I Malakor",
    english: "I am Malakor.",
    note: "The copula es is usually dropped.",
  },
  {
    cat: "greetings",
    enukar: "Shi kolotor?",
    literal: "you where-from",
    english: "Where are you from?",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Na Frostfelltor.",
    literal: "I Frostfell-from",
    english: "I'm from Frostfell.",
    note: "Common Speech place-names take Enukar endings.",
  },
  {
    cat: "greetings",
    enukar: "Sol shive aun.",
    literal: "light you-to always",
    english: "Light be with you always.",
    note: "Formal blessing, used to elders and priests.",
  },
  {
    cat: "greetings",
    enukar: "Korve!",
    literal: "heart-to",
    english: "Cheers!",
    note: 'A toast: "to the heart".',
  },
  {
    cat: "greetings",
    enukar: "Solai shin!",
    literal: "hope yours",
    english: "Good luck!",
    note: "",
  },
  {
    cat: "greetings",
    enukar: "Enusena.",
    literal: "soul-calm",
    english: "Be at peace.",
    note: "Said to the grieving, and at a deathbed.",
  },
  {
    cat: "learning",
    enukar: "Shi Enukar kara hu?",
    literal: "you Enukar speak Q",
    english: "Do you speak Enukar?",
    note: "",
  },
  {
    cat: "learning",
    enukar: "Na Enukar mikka kara.",
    literal: "I Enukar small-ly speak",
    english: "I speak a little Enukar.",
    note: "-ka turns an adjective into an adverb.",
  },
  {
    cat: "learning",
    enukar: "Na neali.",
    literal: "I not-know",
    english: "I don't know.",
    note: "",
  },
  {
    cat: "learning",
    enukar: "Na shi nehura.",
    literal: "I you not-hear",
    english: "I don't understand you.",
    note: 'Literally "I don\'t hear you".',
  },
  {
    cat: "learning",
    enukar: "Sura karash, pras.",
    literal: "again speak!, please",
    english: "Say it again, please.",
    note: "",
  },
  {
    cat: "learning",
    enukar: "Lentka karash, pras.",
    literal: "slow-ly speak!, please",
    english: "Speak slowly, please.",
    note: "",
  },
  {
    cat: "learning",
    enukar: "Ti Enukarsa kesh?",
    literal: "this Enukar-in what",
    english: "How do you say this in Enukar?",
    note: "",
  },
  {
    cat: "learning",
    enukar: "Ti kesh?",
    literal: "this what",
    english: "What is this?",
    note: "",
  },
  {
    cat: "learning",
    enukar: "Ro kesh?",
    literal: "that what",
    english: "What is that?",
    note: "",
  },
  {
    cat: "learning",
    enukar: "Na lernim.",
    literal: "I learn-ing",
    english: "I am learning.",
    note: "",
  },
  {
    cat: "learning",
    enukar: "Shi Talri skri pov hu?",
    literal: "you Talri write can Q",
    english: "Can you write Talri?",
    note: "",
  },
  {
    cat: "road",
    enukar: "Brin kolo?",
    literal: "inn where",
    english: "Where is the inn?",
    note: "",
  },
  {
    cat: "road",
    enukar: "Brin vro.",
    literal: "inn there",
    english: "The inn is over there.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Vagrisve vel kolo?",
    literal: "Vagris-to road where",
    english: "Where is the road to Vagris?",
    note: "",
  },
  {
    cat: "road",
    enukar: "Na Kaeltorave va.",
    literal: "I Kael-Tora-to go",
    english: "I'm going to Kael-Tora.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Long hu?",
    literal: "far Q",
    english: "Is it far?",
    note: "",
  },
  {
    cat: "road",
    enukar: "Nai, kurt.",
    literal: "no, near",
    english: "No, it's close.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Rhov vash!",
    literal: "north go!",
    english: "Go north!",
    note: "",
  },
  {
    cat: "road",
    enukar: "Stalash!",
    literal: "stop!",
    english: "Halt!",
    note: "The sentry's challenge at every Rim gate.",
  },
  {
    cat: "road",
    enukar: "Shi kevai temvo?",
    literal: "you when come-will",
    english: "When will you come?",
    note: "",
  },
  {
    cat: "road",
    enukar: "Morrem.",
    literal: "tomorrow",
    english: "Tomorrow.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Na karta dum.",
    literal: "I map need",
    english: "I need a map.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Vel perel.",
    literal: "road dangerous",
    english: "The road is dangerous.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Kaeldorsa volki.",
    literal: "forest-in wolves",
    english: "There are wolves in the forest.",
    note: 'No word for "there is": just name the thing and the place.',
  },
  {
    cat: "road",
    enukar: "Na num yal.",
    literal: "I sleep want",
    english: "I want to sleep.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Lumeth kalt.",
    literal: "night cold",
    english: "The night is cold.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Rhogi falim.",
    literal: "snows fall-ing",
    english: "It's snowing.",
    note: "",
  },
  {
    cat: "road",
    enukar: "Sol solel tema.",
    literal: "sun bright today",
    english: "The sun is bright today.",
    note: "",
  },
  {
    cat: "market",
    enukar: "Ti kem?",
    literal: "this how-much",
    english: "How much is this?",
    note: "",
  },
  {
    cat: "market",
    enukar: "Gal kopi.",
    literal: "ten coins",
    english: "Ten coins.",
    note: "Ten is gal; remember Enukar counts in twelves.",
  },
  {
    cat: "market",
    enukar: "Tramor ur mik, pras.",
    literal: "price more small, please",
    english: "A lower price, please.",
    note: "",
  },
  {
    cat: "market",
    enukar: "Na ti travo.",
    literal: "I this trade-will",
    english: "I'll take it.",
    note: "",
  },
  {
    cat: "market",
    enukar: "Brand fort hu?",
    literal: "sword strong Q",
    english: "Is the sword strong?",
    note: "",
  },
  {
    cat: "market",
    enukar: "Fordar, ti sanash, pras.",
    literal: "smith, this mend!, please",
    english: "Smith, please mend this.",
    note: "",
  },
  {
    cat: "market",
    enukar: "Na pan e briv yal.",
    literal: "I bread and ale want",
    english: "I'd like bread and ale.",
    note: "",
  },
  {
    cat: "market",
    enukar: "Meshor bon ish!",
    literal: "food good truly",
    english: "The food is very good!",
    note: "",
  },
  {
    cat: "market",
    enukar: "Na kop nehal.",
    literal: "I coin not-have",
    english: "I have no money.",
    note: "",
  },
  {
    cat: "market",
    enukar: "Kist kolo?",
    literal: "chest where",
    english: "Where is the chest?",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Brakash!",
    literal: "fight!",
    english: "Fight!",
    note: "Commands end in -ash.",
  },
  {
    cat: "battle",
    enukar: "Skeldash!",
    literal: "defend!",
    english: "Defend!",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Nari aiva!",
    literal: "we together",
    english: "Together!",
    note: "The party's rallying cry.",
  },
  {
    cat: "battle",
    enukar: "Neheskash!",
    literal: "not-fear!",
    english: "Don't be afraid!",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Bek alto!",
    literal: "beast above",
    english: "Beast above!",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Oka!",
    literal: "fire",
    english: "Fire!",
    note: "A warning shout, not an order to shoot.",
  },
  {
    cat: "battle",
    enukar: "Na treldar dum!",
    literal: "I healer need",
    english: "I need a healer!",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Trelash!",
    literal: "heal!",
    english: "Heal!",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Kor fort!",
    literal: "heart strong",
    english: "Stay strong! / Courage!",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Nari gorvra!",
    literal: "we win-did",
    english: "We won!",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Na nepov...",
    literal: "I not-can",
    english: "I can't...",
    note: "",
  },
  {
    cat: "battle",
    enukar: "Rakash!",
    literal: "run!",
    english: "Run!",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Na shi ilva.",
    literal: "I you love",
    english: "I love you.",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Shi nan teli.",
    literal: "you my friend",
    english: "You are my friend.",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Na shi aun tarivo.",
    literal: "I you always remember-will",
    english: "I will always remember you.",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Na hesk.",
    literal: "I fear",
    english: "I'm afraid.",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Na nelumi.",
    literal: "I not-happy",
    english: "I'm sad.",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Na lumi ish!",
    literal: "I happy truly",
    english: "I'm so happy!",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Shi koranel.",
    literal: "you brave",
    english: "You are brave.",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Nari aiva kaelvo.",
    literal: "we together stand-will",
    english: "We will stand together.",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Na shi helpavo.",
    literal: "I you help-will",
    english: "I will help you.",
    note: "",
  },
  {
    cat: "friends",
    enukar: "Kred na.",
    literal: "trust me",
    english: "Trust me.",
    note: "Soft request; the -ash command would sound rude here.",
  },
];

export interface Proverb {
  enukar: string;
  literal: string;
  english: string;
  meaning: string;
}

export const PROVERBS: Proverb[] = [
  {
    enukar: "Solli mik, noth gar ne.",
    literal: "candle small, dark great not",
    english: "A small candle, and the great dark is gone.",
    meaning: "Small kindness defeats despair.",
  },
  {
    enukar: "Rhog aun ne.",
    literal: "frost forever not",
    english: "Frost is not forever.",
    meaning: "Hard times pass. Said every Rhogan (winter).",
  },
  {
    enukar: "Dor kael, rus duva.",
    literal: "tree stands, roots deep",
    english: "The tree stands; its roots are deep.",
    meaning: "Strength comes from family and home.",
  },
  {
    enukar: "Sporn mik, dor gar.",
    literal: "seed small, tree great",
    english: "Small seed, great tree.",
    meaning: "Patience; every great thing starts small.",
  },
  {
    enukar: "Chrai gyva, chrai dun.",
    literal: "time gives, time takes",
    english: "Time gives, time takes.",
    meaning: "Priests' saying; nothing is kept forever.",
  },
  {
    enukar: "Nahdar nenum.",
    literal: "sentry not-sleeps",
    english: "The sentry does not sleep.",
    meaning: "Stay watchful. Frostfell's motto.",
  },
  {
    enukar: "Bar bar bera.",
    literal: "stone stone carries",
    english: "Stone carries stone.",
    meaning: "We hold each other up. (A famous tongue-twister.)",
  },
  {
    enukar: "Mal mal, sporn mal.",
    literal: "earth bad, seed bad",
    english: "Bad earth, bad seed.",
    meaning: "Wordplay on the two meanings of mal.",
  },
  {
    enukar: "Oka ulve nekara.",
    literal: "fire water-to not-speaks",
    english: "Fire does not speak to water.",
    meaning: "Some things will never agree. Every child learns the element triangle from it.",
  },
  {
    enukar: "Shev ain, hur tov.",
    literal: "eye one, ear two",
    english: "One eye, two ears.",
    meaning: "Listen twice as much as you look.",
  },
  {
    enukar: "Hon thal, kop ves.",
    literal: "honour anchor, coin wind",
    english: "Honour is an anchor; coin is wind.",
    meaning: "",
  },
  {
    enukar: "Gyvor ritorvo.",
    literal: "generosity return-will",
    english: "Generosity comes back.",
    meaning: "",
  },
  {
    enukar: "Enu nemorta.",
    literal: "soul not-dies",
    english: "The soul does not die.",
    meaning: "Said at funerals.",
  },
  {
    enukar: "Lak melkan.",
    literal: "lake milk-of",
    english: "A lake of milk.",
    meaning: "Great plenty; a feast.",
  },
  {
    enukar: "Teli rapi, kin aun.",
    literal: "friend fast, family always",
    english: "Friends come fast; family is forever.",
    meaning: "",
  },
  {
    enukar: "Sala long, vel ain.",
    literal: "journey long, road one",
    english: "Long journey, one road.",
    meaning: "Keep going; take one road at a time.",
  },
];

export const MONTHS: { name: string; meaning: string; season: string; note: string }[] = [
  {
    name: "Rhogmon",
    meaning: "Frost-month",
    season: "winter",
    note: "The year begins.",
  },
  {
    name: "Krevmon",
    meaning: "Crack-month",
    season: "winter",
    note: "Ice splits on the rivers.",
  },
  {
    name: "Ulmon",
    meaning: "Water-month",
    season: "winter",
    note: "Meltwater; winter ends.",
  },
  {
    name: "Flormon",
    meaning: "Flower-month",
    season: "spring",
    note: "",
  },
  {
    name: "Solmon",
    meaning: "Sun-month",
    season: "spring",
    note: "Pilgrims walk to the Talen temples.",
  },
  {
    name: "Tarvmon",
    meaning: "Field-month",
    season: "spring",
    note: "Planting.",
  },
  {
    name: "Okamon",
    meaning: "Flame-month",
    season: "summer",
    note: "Midsummer fires in Aethel-Sol.",
  },
  {
    name: "Sanmon",
    meaning: "Sand-month",
    season: "summer",
    note: "The Meridian dry season.",
  },
  {
    name: "Vesmon",
    meaning: "Wind-month",
    season: "summer",
    note: "The hot winds.",
  },
  {
    name: "Lifmon",
    meaning: "Leaf-month",
    season: "autumn",
    note: "Harvest and falling leaves.",
  },
  {
    name: "Nothmon",
    meaning: "Shadow-month",
    season: "autumn",
    note: "The nights grow long.",
  },
  {
    name: "Nahdmon",
    meaning: "Vigil-month",
    season: "autumn",
    note: "Ends with Nahdgar, a night when lamps burn until dawn.",
  },
];

export const WEEKDAYS = [
  { name: "okadai", meaning: "Fireday" },
  { name: "rhogdai", meaning: "Iceday" },
  { name: "maldai", meaning: "Earthday" },
  { name: "soldai", meaning: "Lightday, the day of rest" },
  { name: "nothdai", meaning: "Shadowday" },
  { name: "aethdai", meaning: "Aetherday" },
];

/** 0–11. Talri digits are typed 0–9, then * for ten and # for eleven. */
export const DIGIT_WORDS = ["vae", "ain", "tov", "sar", "kel", "rim", "hesh", "vesh", "dov", "nir", "gal", "lor"];
export const DIGIT_KEYS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "#"];

/** A number in the twelve-count: Enukar words and the digits to type in Talri (base 12). */
export function twelveCount(n: number): { words: string; digits: string; dozenal: string } {
  const digits = (x: number): number[] => (x < 12 ? [x] : [...digits(Math.floor(x / 12)), x % 12]);
  const ds = digits(n);
  const words = (x: number): string => {
    if (x < 12) return DIGIT_WORDS[x];
    if (x === 1728) return "orv";
    if (x < 144) {
      const [a, b] = [Math.floor(x / 12), x % 12];
      return [a > 1 ? DIGIT_WORDS[a] : "", "chra", b ? DIGIT_WORDS[b] : ""].filter(Boolean).join(" ");
    }
    const [c, rest] = [Math.floor(x / 144), x % 144];
    return [c > 1 ? DIGIT_WORDS[c] : "", "chrav", rest ? words(rest) : ""].filter(Boolean).join(" ");
  };
  return {
    words: words(n),
    digits: ds.map((d) => DIGIT_KEYS[d]).join(""),
    dozenal: ds.map((d) => (d === 10 ? "X" : d === 11 ? "E" : String(d))).join("·"),
  };
}

/** Common Speech letters Enukar lacks, spelled by sound (the font does this too). */
export function soundSpell(s: string): string {
  return s
    .toLowerCase()
    .replace(/[cqx]/g, "k")
    .replace(/w/g, "v")
    .replace(/j/g, "y")
    .replace(/[^a-z' ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export interface NameMeaning {
  name: string;
  talri: string; // spelled by sound
  meaning: string;
  from: string;
  kind: "hero" | "place" | "word";
}

/** Canon etymologies from the Bible's gazetteer, only for names already public on this site. */
export const NAMES: NameMeaning[] = [
  { name: "Malakor", talri: "malakor", meaning: "Heart of the Land", from: "mal (earth) + kor (heart)", kind: "hero" },
  { name: "Lyra", talri: "lyra", meaning: "Thread", from: "lyr (thread, harp-string)", kind: "hero" },
  { name: "Vesper", talri: "vesper", meaning: "Dusk-one", from: "vesp (evening) + old -er", kind: "hero" },
  {
    name: "Kaelen",
    talri: "kaelen",
    meaning: "The Standing One",
    from: "kael (to stand tall) + old -en",
    kind: "hero",
  },
  { name: "Bardock", talri: "bardok", meaning: "Bound Stone", from: "bar (stone) + dok (bound)", kind: "hero" },
  { name: "Cera", talri: "kera", meaning: "The Breaker", from: "kera (to break)", kind: "hero" },
  { name: "Syd", talri: "syd", meaning: "No Enukar meaning: a name from his martial order", from: "", kind: "hero" },
  { name: "Enuk", talri: "enuk", meaning: "The soul-land", from: "enu (soul) + old -k", kind: "place" },
  { name: "Aethel-Sol", talri: "aethelsol", meaning: "High Sun", from: "aethel (high) + sol (sun)", kind: "place" },
  { name: "Kael-Tora", talri: "kaeltora", meaning: "The Standing Crown", from: "kael + tora (crown)", kind: "place" },
  { name: "Vagris", talri: "vagris", meaning: "Place of the Seal", from: "vagr (seal) + -is (place)", kind: "place" },
  { name: "Enukar", talri: "enukar", meaning: "Soul-speech", from: "enu (soul) + kar (speech)", kind: "word" },
  { name: "Talri", talri: "talri", meaning: "Little Talen", from: "Talen + -li, worn down to -ri", kind: "word" },
];

/** The name forge: roots and endings from the Bible's "How to make an Enukar name". */
export const NAME_ROOTS = [
  { root: "kor", meaning: "heart" },
  { root: "sol", meaning: "light" },
  { root: "thes", meaning: "star" },
  { root: "rhog", meaning: "frost" },
  { root: "mar", meaning: "sea" },
  { root: "lyr", meaning: "thread" },
  { root: "oka", meaning: "flame" },
  { root: "kael", meaning: "stand tall" },
  { root: "luma", meaning: "moon" },
  { root: "dor", meaning: "tree" },
  { root: "bar", meaning: "stone" },
  { root: "ves", meaning: "wind" },
];
export const NAME_ENDINGS = [
  { end: "a", meaning: "soft, a Rim favourite" },
  { end: "i", meaning: "soft and bright" },
  { end: "en", meaning: "strong, old-fashioned" },
  { end: "ar", meaning: "strong, old-fashioned" },
  { end: "li", meaning: "a pet name: little one" },
  { end: "is", meaning: "a place, for a village or a fort" },
];

/** Joins a root and an ending the way the Bible's examples do (Okari, Thesa, Solen). */
export function forgeName(root: string, end: string): string {
  const v = /[aeiou]$/.test(root);
  let s: string;
  if (v && /^[aeiou]/.test(end)) s = end === "i" || end === "is" ? root + "r" + end : root.slice(0, -1) + end;
  else s = root + end;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const LULLABY = [
  { enukar: "Numash, helli, numash,", english: "Sleep, little one, sleep," },
  { enukar: "luma alto, thesi solel.", english: "the moon above, the stars bright." },
  { enukar: "Volk vro, netem;", english: "The wolf is out there, but does not come;" },
  { enukar: "nahdar porta nahda.", english: "the sentry watches the gate." },
  { enukar: "Mada lo, aun lo.", english: "Mother is here, always here." },
  { enukar: "Numash, helli, numash.", english: "Sleep, little one, sleep." },
];

export const TONGUE_TWISTERS = [
  { enukar: "Bar bar bera.", english: "Stone carries stone." },
  { enukar: "Mal mal, sporn mal.", english: "Bad earth, bad seed." },
  { enukar: "Tem tem, teli!", english: "Come now, friend!" },
  { enukar: "Rhogi rhogel rhogavra.", english: "The icy snows froze." },
];
