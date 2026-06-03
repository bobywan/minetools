export type Echange = {
  vend: string;
  vendIcon: string;
  contre: string;
  contreIcon: string;
  note?: string;
  rentable: boolean;
};

export type Metier = {
  id: string;
  nom: string;
  icon: string;
  bloc: string;
  blocIcon: string;
  description: string;
  echanges: Echange[];
};

export const metiers: Metier[] = [
  {
    id: "flecheur",
    nom: "Flécheur",
    icon: "🏹",
    bloc: "Établi de Tailleur de Flèches",
    blocIcon: "🪵",
    description: "L'un des meilleurs pour générer des émeraudes rapidement via les bâtons.",
    echanges: [
      {
        vend: "20–22 Bâtons",
        vendIcon: "🪵",
        contre: "1 Émeraude",
        contreIcon: "💚",
        note: "Très rentable car les bâtons sont faciles à fabriquer.",
        rentable: true,
      },
      {
        vend: "24–36 Silex",
        vendIcon: "🪨",
        contre: "1 Émeraude",
        contreIcon: "💚",
        note: "Silex obtenu en minant du gravier.",
        rentable: true,
      },
      {
        vend: "14 Plumes",
        vendIcon: "🪶",
        contre: "1 Émeraude",
        contreIcon: "💚",
        rentable: false,
      },
      {
        vend: "1 Émeraude + 1 Arc",
        vendIcon: "💚",
        contre: "Arc enchanté",
        contreIcon: "🏹",
        note: "Prix variable selon l'enchantement.",
        rentable: true,
      },
      {
        vend: "1 Émeraude",
        vendIcon: "💚",
        contre: "10 Flèches",
        contreIcon: "🏹",
        rentable: false,
      },
    ],
  },
  {
    id: "armurier",
    nom: "Armurier",
    icon: "🛡️",
    bloc: "Forge",
    blocIcon: "⚒️",
    description: "Échange des lingots de fer contre des émeraudes et vend des armures enchantées.",
    echanges: [
      {
        vend: "15–19 Lingots de fer",
        vendIcon: "🔩",
        contre: "1 Émeraude",
        contreIcon: "💚",
        note: "Pratique pour recycler le fer excédentaire.",
        rentable: true,
      },
      {
        vend: "4 Lingots de fer",
        vendIcon: "🔩",
        contre: "1 Émeraude",
        contreIcon: "💚",
        note: "Au rang Journalier (moins cher).",
        rentable: true,
      },
      {
        vend: "1 Émeraude",
        vendIcon: "💚",
        contre: "Casque de fer",
        contreIcon: "⛑️",
        rentable: false,
      },
      {
        vend: "5–7 Émeraudes + Armure diamant",
        vendIcon: "💚",
        contre: "Armure diamant enchantée",
        contreIcon: "🛡️",
        note: "Excellent rapport si Mending est disponible.",
        rentable: true,
      },
    ],
  },
  {
    id: "cartographe",
    nom: "Cartographe",
    icon: "🗺️",
    bloc: "Table de Cartographie",
    blocIcon: "🗺️",
    description: "Vend des cartes vers les structures cachées et du papier.",
    echanges: [
      {
        vend: "24 Papiers",
        vendIcon: "📄",
        contre: "1 Émeraude",
        contreIcon: "💚",
        note: "Papier facile à produire avec de la canne à sucre.",
        rentable: true,
      },
      {
        vend: "1 Boussole",
        vendIcon: "🧭",
        contre: "1 Émeraude",
        contreIcon: "💚",
        rentable: false,
      },
      {
        vend: "13 Émeraudes + 1 Boussole",
        vendIcon: "💚",
        contre: "Carte de Forteresse de l'Océan",
        contreIcon: "🗺️",
        note: "Seul moyen fiable de trouver les Forteresses de l'Océan.",
        rentable: true,
      },
      {
        vend: "14 Émeraudes + 1 Boussole",
        vendIcon: "💚",
        contre: "Carte de Manoir des Bois",
        contreIcon: "🏚️",
        note: "Permet de trouver les Mansions.",
        rentable: true,
      },
    ],
  },
  {
    id: "pretre",
    nom: "Prêtre",
    icon: "⚗️",
    bloc: "Table de Brassage",
    blocIcon: "🧪",
    description: "Échange de la pourriture contre des émeraudes et vend des objets rares.",
    echanges: [
      {
        vend: "32 Chair pourrie",
        vendIcon: "🧟",
        contre: "1 Émeraude",
        contreIcon: "💚",
        note: "La chair pourrie s'accumule facilement avec un farm zombie.",
        rentable: true,
      },
      {
        vend: "1 Émeraude",
        vendIcon: "💚",
        contre: "1 Perle de l'Ender",
        contreIcon: "🟣",
        note: "Excellent moyen d'obtenir des Perles sans aller dans l'End.",
        rentable: true,
      },
      {
        vend: "3 Émeraudes",
        vendIcon: "💚",
        contre: "1 Flacon d'expérience",
        contreIcon: "🧪",
        note: "Utile pour réparer les outils avec l'enclume.",
        rentable: true,
      },
      {
        vend: "4 Émeraudes",
        vendIcon: "💚",
        contre: "Bouteille d'enchantement",
        contreIcon: "✨",
        rentable: false,
      },
    ],
  },
  {
    id: "bibliothecaire",
    nom: "Bibliothécaire",
    icon: "📚",
    bloc: "Pupitre",
    blocIcon: "📖",
    description: "Vend des livres enchantés. Peut proposer n'importe quel enchantement.",
    echanges: [
      {
        vend: "24 Papiers",
        vendIcon: "📄",
        contre: "1 Émeraude",
        contreIcon: "💚",
        rentable: true,
      },
      {
        vend: "1 Livre",
        vendIcon: "📚",
        contre: "1 Émeraude",
        contreIcon: "💚",
        rentable: false,
      },
      {
        vend: "5–64 Émeraudes + 1 Livre",
        vendIcon: "💚",
        contre: "Livre enchanté (aléatoire)",
        contreIcon: "📖",
        note: "Réinitialise le pupitre jusqu'à obtenir Mending ou Silk Touch.",
        rentable: true,
      },
      {
        vend: "20 Émeraudes",
        vendIcon: "💚",
        contre: "Étagère",
        contreIcon: "🗄️",
        rentable: false,
      },
    ],
  },
];
