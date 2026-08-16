export const info = {
  name: "U Mikeše",
  tagline: "Pizzeria & pec na dřevo",
  street: "Zborovská 14",
  city: "150 00 Praha 5 — Smíchov",
  phone: "+420 233 555 128",
  phoneHref: "tel:+420233555128",
  email: "ahoj@umikese.cz",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=14.4055%2C50.0742%2C14.4155%2C50.0792&layer=mapnik&marker=50.0767%2C14.4105",
  mapLink: "https://www.openstreetmap.org/?mlat=50.0767&mlon=14.4105#map=17/50.0767/14.4105",
} as const;

export const hours: { day: string; time: string }[] = [
  { day: "Pondělí", time: "zavřeno" },
  { day: "Úterý — čtvrtek", time: "11:30 — 22:00" },
  { day: "Pátek", time: "11:30 — 23:30" },
  { day: "Sobota", time: "12:00 — 23:30" },
  { day: "Neděle", time: "12:00 — 21:00" },
];

export type MenuItem = {
  name: string;
  desc: string;
  price: number;
  tags?: string[];
};

export type MenuSection = {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
};

export const menu: MenuSection[] = [
  {
    id: "pizza",
    title: "Pizza",
    note: "Průměr 32 cm. Bezlepkové těsto +45 Kč.",
    items: [
      {
        name: "Marinara",
        desc: "San Marzano, česnek, oregano, olivový olej",
        price: 189,
        tags: ["Vegan"],
      },
      {
        name: "Margherita",
        desc: "San Marzano, fior di latte, bazalka, parmezán",
        price: 229,
      },
      {
        name: "Mikeš",
        desc: "Uzená šunka od Hejtmánka, žampiony, fior di latte, tymián",
        price: 279,
        tags: ["Náš favorit"],
      },
      {
        name: "Diavola",
        desc: "Pikantní salám ventricina, chilli, olivy, fior di latte",
        price: 289,
        tags: ["Pikantní"],
      },
      {
        name: "Quattro formaggi",
        desc: "Gorgonzola, fior di latte, provolone, parmezán, med",
        price: 299,
      },
      {
        name: "Bufala",
        desc: "San Marzano, mozzarella di bufala, cherry rajčata, bazalka",
        price: 309,
      },
      {
        name: "Prosciutto e rucola",
        desc: "Parmská šunka 18 měsíců, rukola, parmezán, fior di latte",
        price: 319,
      },
      {
        name: "Ortolana",
        desc: "Grilovaná cuketa, lilek, paprika, cibule, bazalkové pesto",
        price: 259,
        tags: ["Vege"],
      },
      {
        name: "Tartufo",
        desc: "Lanýžový krém, žampiony, provolone, pažitka",
        price: 329,
        tags: ["Vege"],
      },
      {
        name: "Nduja",
        desc: "Kalábrijská nduja, stracciatella, cibule, chilli med",
        price: 329,
        tags: ["Pikantní", "Novinka"],
      },
      {
        name: "Hrušková",
        desc: "Gorgonzola, hruška, vlašské ořechy, rozmarýn",
        price: 289,
        tags: ["Vege"],
      },
      {
        name: "Salsiccia e friarielli",
        desc: "Domácí klobása, brokolice friarielli, provolone, česnek",
        price: 319,
      },
    ],
  },
  {
    id: "predkrmy",
    title: "Před pizzou",
    items: [
      { name: "Focaccia s rozmarýnem", desc: "Olivový olej, mořská sůl", price: 89, tags: ["Vegan"] },
      { name: "Olivy Nocellara", desc: "Citronová kůra, tymián", price: 79, tags: ["Vegan"] },
      { name: "Burrata s rajčaty", desc: "Cherry rajčata, bazalka, olivový olej", price: 189 },
      { name: "Prkénko uzenin", desc: "Parmská šunka, ventricina, pecorino", price: 249 },
      { name: "Rukolový salát", desc: "Parmezán, piniové oříšky, balsamico", price: 149, tags: ["Vege"] },
    ],
  },
  {
    id: "dezerty",
    title: "Dezerty",
    items: [
      { name: "Tiramisu", desc: "Mascarpone, espresso, kakao", price: 139 },
      { name: "Panna cotta", desc: "Lesní ovoce, vanilka", price: 129 },
      { name: "Nutella pizza", desc: "Pro dva, mandle, cukr", price: 199 },
    ],
  },
  {
    id: "napoje",
    title: "Nápoje",
    note: "Vinný lístek na baru — 14 vzorků z Itálie a Moravy.",
    items: [
      { name: "Chianti Classico, 0,15 l", desc: "Toskánsko, sangiovese", price: 119 },
      { name: "Lambrusco secco, 0,15 l", desc: "Emilia-Romagna", price: 99 },
      { name: "Pilsner Urquell, 0,5 l", desc: "Tank", price: 69 },
      { name: "Domácí limonáda, 0,4 l", desc: "Citron, bazalka", price: 79 },
      { name: "Espresso", desc: "Doubleshot, směs Fratelli", price: 59 },
    ],
  },
];

export const reviews = [
  {
    text: "Nejlepší kraj v Praze — vzdušný, opečený, ne gumový. A obsluha pozná, když máte hlad.",
    author: "Tereza H.",
    source: "Google",
  },
  {
    text: "Chodíme sem s dětmi každý pátek. Pec vidíte od stolu, kluci koukají celou dobu.",
    author: "Martin K.",
    source: "Google",
  },
  {
    text: "Nduja s chilli medem je návyková. Doporučuji rezervovat, po sedmé je plno.",
    author: "Jakub P.",
    source: "Mapy.cz",
  },
];
