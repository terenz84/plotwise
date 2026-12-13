export type Crop = {
  id: string;
  name: string;
  category: string;
  emoji: string;
  spacingCm: number;
  rowSpacingCm: number;
  color: string;
  season: string;
  tip: string;
};

export const crops: Crop[] = [
  {
    id: "pomodoro",
    name: "Pomodoro",
    category: "Ortaggi",
    emoji: "🍅",
    spacingCm: 45,
    rowSpacingCm: 70,
    color: "#e87853",
    season: "Primavera · estate",
    tip: "Ama il sole e ha bisogno di un tutore.",
  },
  {
    id: "zucchina",
    name: "Zucchina",
    category: "Ortaggi",
    emoji: "🥒",
    spacingCm: 90,
    rowSpacingCm: 100,
    color: "#8da968",
    season: "Primavera · estate",
    tip: "Lascia spazio alle sue foglie larghe.",
  },
  {
    id: "lattuga",
    name: "Lattuga",
    category: "Ortaggi",
    emoji: "🥬",
    spacingCm: 25,
    rowSpacingCm: 30,
    color: "#a7bd79",
    season: "Quasi tutto l'anno",
    tip: "Gradisce un po' d'ombra nelle giornate calde.",
  },
  {
    id: "carota",
    name: "Carota",
    category: "Ortaggi",
    emoji: "🥕",
    spacingCm: 8,
    rowSpacingCm: 25,
    color: "#e6a054",
    season: "Primavera · autunno",
    tip: "Preferisce un terreno soffice e senza sassi.",
  },
  {
    id: "fragola",
    name: "Fragola",
    category: "Frutta",
    emoji: "🍓",
    spacingCm: 30,
    rowSpacingCm: 40,
    color: "#d97978",
    season: "Primavera · estate",
    tip: "Pacciama il terreno per tenere puliti i frutti.",
  },
  {
    id: "basilico",
    name: "Basilico",
    category: "Erbe aromatiche",
    emoji: "🌿",
    spacingCm: 25,
    rowSpacingCm: 30,
    color: "#8aa789",
    season: "Primavera · estate",
    tip: "Raccogli spesso le cime per farlo infoltire.",
  },
  {
    id: "peperone",
    name: "Peperone",
    category: "Ortaggi",
    emoji: "🫑",
    spacingCm: 40,
    rowSpacingCm: 60,
    color: "#d38d59",
    season: "Primavera · estate",
    tip: "Scegli una posizione calda e riparata.",
  },
  {
    id: "piselli",
    name: "Piselli",
    category: "Ortaggi",
    emoji: "🫛",
    spacingCm: 10,
    rowSpacingCm: 45,
    color: "#89a67a",
    season: "Fine inverno · primavera",
    tip: "Prevedi una rete o un sostegno per i rampicanti.",
  },
];
