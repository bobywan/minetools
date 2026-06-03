export type PotionEffect = "positif" | "negatif" | "neutre";

export type Ingredient = {
  nom: string;
  icon: string;
};

export type Potion = {
  id: string;
  nom: string;
  icon: string;
  effet: PotionEffect;
  description: string;
  ingredients: Ingredient[];
  duree: string;
  prolongeable: boolean;
  amplifiable: boolean;
};

export const potions: Potion[] = [
  {
    id: "force",
    nom: "Potion de Force",
    icon: "💪",
    effet: "positif",
    description: "Augmente les dégâts de mêlée de 3 points (+1,5 cœurs).",
    duree: "3 min",
    prolongeable: true,
    amplifiable: true,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Poudre de Blaze", icon: "✨" },
    ],
  },
  {
    id: "regeneration",
    nom: "Potion de Régénération",
    icon: "❤️‍🔥",
    effet: "positif",
    description: "Régénère 1 cœur toutes les 2,5 secondes.",
    duree: "45 s",
    prolongeable: true,
    amplifiable: true,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Larme de Ghast", icon: "💧" },
    ],
  },
  {
    id: "vitesse",
    nom: "Potion de Vitesse",
    icon: "💨",
    effet: "positif",
    description: "Augmente la vitesse de déplacement de 20%.",
    duree: "3 min",
    prolongeable: true,
    amplifiable: true,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Sucre", icon: "🍬" },
    ],
  },
  {
    id: "soin",
    nom: "Potion de Soin",
    icon: "💊",
    effet: "positif",
    description: "Soigne instantanément 4 cœurs (Soin II : 8 cœurs).",
    duree: "Instantané",
    prolongeable: false,
    amplifiable: true,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Chair de Lapin", icon: "🐇" },
    ],
  },
  {
    id: "invisibilite",
    nom: "Potion d'Invisibilité",
    icon: "👻",
    effet: "positif",
    description: "Rend le joueur invisible. Les armures restent visibles.",
    duree: "3 min",
    prolongeable: true,
    amplifiable: false,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Sucre", icon: "🍬" },
      { nom: "Potion de Vitesse", icon: "💨" },
      { nom: "Œil de Araignée Fermenté", icon: "🕷️" },
    ],
  },
  {
    id: "resistance-au-feu",
    nom: "Résistance au Feu",
    icon: "🔥",
    effet: "positif",
    description: "Immunité totale au feu, à la lave et aux Blazes.",
    duree: "3 min",
    prolongeable: true,
    amplifiable: false,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Crème de Magma", icon: "🧱" },
    ],
  },
  {
    id: "respiration",
    nom: "Potion de Respiration",
    icon: "🌊",
    effet: "positif",
    description: "Permet de respirer sous l'eau indéfiniment.",
    duree: "3 min",
    prolongeable: true,
    amplifiable: false,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Poisson Gonflable", icon: "🐡" },
    ],
  },
  {
    id: "poison",
    nom: "Potion de Poison",
    icon: "🤢",
    effet: "negatif",
    description: "Inflige 1 dégât toutes les 1,5 secondes. Ne peut pas tuer.",
    duree: "45 s",
    prolongeable: true,
    amplifiable: true,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Œil de Araignée", icon: "👁️" },
    ],
  },
  {
    id: "lenteur",
    nom: "Potion de Lenteur",
    icon: "🐌",
    effet: "negatif",
    description: "Réduit la vitesse de déplacement de 15%.",
    duree: "1 min 30",
    prolongeable: true,
    amplifiable: false,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Sucre", icon: "🍬" },
      { nom: "Potion de Vitesse", icon: "💨" },
      { nom: "Œil de Araignée Fermenté", icon: "🕷️" },
    ],
  },
  {
    id: "saut",
    nom: "Potion de Saut",
    icon: "🐸",
    effet: "positif",
    description: "Augmente la hauteur de saut et réduit les dégâts de chute.",
    duree: "3 min",
    prolongeable: true,
    amplifiable: true,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Pied de Lapin", icon: "🐾" },
    ],
  },
  {
    id: "vision-nocturne",
    nom: "Vision Nocturne",
    icon: "🌙",
    effet: "positif",
    description: "Voit parfaitement dans le noir complet.",
    duree: "3 min",
    prolongeable: true,
    amplifiable: false,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Carotte Dorée", icon: "🥕" },
    ],
  },
  {
    id: "force-tortue",
    nom: "Carapace de Tortue",
    icon: "🐢",
    effet: "positif",
    description: "Confère l'effet Résistance I et permet de respirer sous l'eau.",
    duree: "10 s",
    prolongeable: true,
    amplifiable: false,
    ingredients: [
      { nom: "Verrue du Nether", icon: "🍄" },
      { nom: "Carapace de Tortue", icon: "🐢" },
    ],
  },
];
