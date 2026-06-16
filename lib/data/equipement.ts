export type EnchantTier = "essentiel" | "recommandé" | "situationnel";
export type GearCategory = "armure" | "arme" | "outil";

export type GearEnchant = {
  name: string;
  maxLevel: string;
  tier: EnchantTier;
  effect: string;
  incompatibleWith?: string[];
};

export type GearItem = {
  id: string;
  name: string;
  icon: string;
  category: GearCategory;
  slot: string;
  enchants: GearEnchant[];
  note?: string;
};

export const gear: GearItem[] = [
  // ── ARMURE ──────────────────────────────────────────────────────────────────
  {
    id: "casque",
    name: "Casque",
    icon: "⛑️",
    category: "armure",
    slot: "Tête",
    enchants: [
      {
        name: "Protection IV",
        maxLevel: "IV",
        tier: "essentiel",
        effect: "Réduit tous les types de dégâts de 16 %. Cumulable sur chaque pièce (cap à 80 %).",
      },
      {
        name: "Respiration III",
        maxLevel: "III",
        tier: "essentiel",
        effect: "Allonge le temps de respiration sous l'eau de 15 s par niveau (+45 s au total).",
      },
      {
        name: "Aqua Affinité I",
        maxLevel: "I",
        tier: "recommandé",
        effect:
          "Mine à vitesse normale sous l'eau (sans l'enchantement, la vitesse est divisée par 5).",
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Réduit la perte de durabilité de 75 %. Indispensable sur tous les équipements.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
        incompatibleWith: ["Infini"],
      },
    ],
  },
  {
    id: "plastron",
    name: "Plastron",
    icon: "🦺",
    category: "armure",
    slot: "Torse",
    enchants: [
      {
        name: "Protection IV",
        maxLevel: "IV",
        tier: "essentiel",
        effect:
          "Réduit tous les types de dégâts. Meilleure pièce d'armure en termes de points de protection.",
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
      {
        name: "Épines III",
        maxLevel: "III",
        tier: "situationnel",
        effect: "Renvoie de 1 à 4 dégâts à l'attaquant. Consomme plus de durabilité.",
      },
    ],
  },
  {
    id: "jambières",
    name: "Jambières",
    icon: "🩳",
    category: "armure",
    slot: "Jambes",
    enchants: [
      {
        name: "Protection IV",
        maxLevel: "IV",
        tier: "essentiel",
        effect: "Réduit tous les types de dégâts.",
      },
      {
        name: "Pas Furtif IV",
        maxLevel: "IV",
        tier: "recommandé",
        effect: "Augmente la vitesse de déplacement en accroupi. Exclusif aux jambières.",
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
    ],
  },
  {
    id: "bottes",
    name: "Bottes",
    icon: "👢",
    category: "armure",
    slot: "Pieds",
    enchants: [
      {
        name: "Protection IV",
        maxLevel: "IV",
        tier: "essentiel",
        effect: "Réduit tous les types de dégâts.",
      },
      {
        name: "Chute de Plume IV",
        maxLevel: "IV",
        tier: "essentiel",
        effect: "Réduit les dégâts de chute de 48 %. Vital contre les projections du Dragon.",
      },
      {
        name: "Légèreté IV",
        maxLevel: "IV",
        tier: "recommandé",
        effect: "Augmente la vitesse de déplacement. Indispensable pour un joueur mobile.",
      },
      {
        name: "Profondeur des Abysses III",
        maxLevel: "III",
        tier: "situationnel",
        effect:
          "Augmente la vitesse de nage et permet de marcher sur l'eau (si Frost Walker n'est pas équipé).",
        incompatibleWith: ["Marcheur des Glaces"],
      },
      {
        name: "Marcheur des Glaces II",
        maxLevel: "II",
        tier: "situationnel",
        effect:
          "Transforme l'eau en glace sous tes pieds. Incompatible avec Profondeur des Abysses.",
        incompatibleWith: ["Profondeur des Abysses"],
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
    ],
    note: "Choisir entre Profondeur des Abysses (nage) et Marcheur des Glaces (surface) selon ton style de jeu.",
  },

  // ── ARMES ───────────────────────────────────────────────────────────────────
  {
    id: "epee",
    name: "Épée",
    icon: "⚔️",
    category: "arme",
    slot: "Main principale",
    enchants: [
      {
        name: "Tranchant V",
        maxLevel: "V",
        tier: "essentiel",
        effect: "+3 dégâts par attaque. Le meilleur enchantement offensif général.",
        incompatibleWith: ["Fléau des Arthropodes", "Châtiment"],
      },
      {
        name: "Pillage III",
        maxLevel: "III",
        tier: "essentiel",
        effect: "Augmente les drops des mobs et la chance d'obtenir des objets rares.",
      },
      {
        name: "Feu IV",
        maxLevel: "IV",
        tier: "recommandé",
        effect: "Enflamme les mobs pendant 8 s. Cuisson auto des animaux (pas besoin de four).",
      },
      {
        name: "Balayage III",
        maxLevel: "III",
        tier: "recommandé",
        effect:
          "Les attaques de balayage infligent jusqu'à 75 % de dégâts aux mobs proches. Java Edition uniquement.",
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
      {
        name: "Châtiment V",
        maxLevel: "V",
        tier: "situationnel",
        effect:
          "+3 dégâts supplémentaires contre les morts-vivants (Zombies, Squelettes, Witherit). À préférer à Tranchant dans les donjons.",
        incompatibleWith: ["Tranchant", "Fléau des Arthropodes"],
      },
      {
        name: "Fléau des Arthropodes V",
        maxLevel: "V",
        tier: "situationnel",
        effect: "+3 dégâts supplémentaires contre les araignées, abeilles et endermites.",
        incompatibleWith: ["Tranchant", "Châtiment"],
      },
    ],
    note: "Tranchant est l'enchantement généraliste. Châtiment V est supérieur contre les morts-vivants (Nether, donjons). Ne peuvent pas coexister.",
  },
  {
    id: "arc",
    name: "Arc",
    icon: "🏹",
    category: "arme",
    slot: "Main secondaire",
    enchants: [
      {
        name: "Puissance V",
        maxLevel: "V",
        tier: "essentiel",
        effect: "+50 % de dégâts par flèche. Permet de one-shot la plupart des mobs non-armurés.",
      },
      {
        name: "Infini I",
        maxLevel: "I",
        tier: "essentiel",
        effect: "Une seule flèche dans l'inventaire suffit. Ne consomme pas les flèches normales.",
        incompatibleWith: ["Réparation"],
      },
      {
        name: "Recul II",
        maxLevel: "II",
        tier: "recommandé",
        effect: "Projette les mobs vers l'arrière — utile pour maintenir une distance de sécurité.",
      },
      {
        name: "Feu II",
        maxLevel: "II",
        tier: "recommandé",
        effect: "Les flèches enflamment les cibles pendant 5 s.",
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4. Particulièrement utile si tu n'as pas Infini.",
      },
      {
        name: "Piqûre IV",
        maxLevel: "IV",
        tier: "situationnel",
        effect:
          "Flèches perforantes : traversent les cibles et ignorent les boucliers. Incompatible avec Infini.",
        incompatibleWith: ["Infini"],
      },
    ],
    note: "Infini et Réparation sont incompatibles. Choisis Infini pour l'utilisation générale, Réparation si tu as accès à l'XP facilement.",
  },

  // ── OUTILS ──────────────────────────────────────────────────────────────────
  {
    id: "pioche",
    name: "Pioche",
    icon: "⛏️",
    category: "outil",
    slot: "Récolte",
    enchants: [
      {
        name: "Efficacité V",
        maxLevel: "V",
        tier: "essentiel",
        effect: "Vitesse de minage ×3. Indispensable pour toute séance de farm de minerais.",
      },
      {
        name: "Fortune III",
        maxLevel: "III",
        tier: "essentiel",
        effect:
          "Multiplie les drops des minerais (jusqu'à ×4). Idéal pour les diamants, lapis, redstone.",
        incompatibleWith: ["Toucher de Soie"],
      },
      {
        name: "Toucher de Soie I",
        maxLevel: "I",
        tier: "situationnel",
        effect:
          "Le bloc droppé est le bloc lui-même (glace, gazon, verre, minerai brut). Incompatible avec Fortune.",
        incompatibleWith: ["Fortune"],
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
    ],
    note: "Avoir 2 pioches : une Fortune III pour les minerais précieux, une Toucher de Soie pour les blocs spéciaux.",
  },
  {
    id: "pelle",
    name: "Pelle",
    icon: "🪏",
    category: "outil",
    slot: "Récolte",
    enchants: [
      {
        name: "Efficacité V",
        maxLevel: "V",
        tier: "essentiel",
        effect: "Vitesse de creusement ×3 sur terre, sable, gravier, neige.",
      },
      {
        name: "Fortune III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Plus de drops sur le gravier (silex), la terre d'âme, les plantes.",
        incompatibleWith: ["Toucher de Soie"],
      },
      {
        name: "Toucher de Soie I",
        maxLevel: "I",
        tier: "situationnel",
        effect: "Collecte la neige en bloc, la terre avec gazon, la glace bleue.",
        incompatibleWith: ["Fortune"],
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
    ],
  },
  {
    id: "hache",
    name: "Hache",
    icon: "🪓",
    category: "outil",
    slot: "Récolte / Combat",
    enchants: [
      {
        name: "Efficacité V",
        maxLevel: "V",
        tier: "essentiel",
        effect: "Vitesse de coupe ×3 sur le bois, citrouilles, pastèques.",
      },
      {
        name: "Fortune III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Plus de pommes, de graines et de bâtons lors de la coupe des feuilles.",
        incompatibleWith: ["Toucher de Soie"],
      },
      {
        name: "Toucher de Soie I",
        maxLevel: "I",
        tier: "situationnel",
        effect: "Récupère les feuilles, rayons de miel et autres blocs fragiles sans les casser.",
        incompatibleWith: ["Fortune"],
      },
      {
        name: "Tranchant V",
        maxLevel: "V",
        tier: "situationnel",
        effect: "La hache peut servir d'arme : +3 dégâts, et désactive les boucliers adverses.",
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
    ],
    note: "La hache avec Tranchant V désactive les boucliers — très efficace en PvP ou contre certains mobs.",
  },
  {
    id: "houe",
    name: "Houe",
    icon: "🌾",
    category: "outil",
    slot: "Agriculture",
    enchants: [
      {
        name: "Efficacité V",
        maxLevel: "V",
        tier: "essentiel",
        effect:
          "Récolte instantanée des cultures en zone (rayon croissant selon niveau). Indispensable pour les grandes fermes.",
      },
      {
        name: "Fortune III",
        maxLevel: "III",
        tier: "essentiel",
        effect:
          "Multiplie les graines et les crops à la récolte (blé, carottes, patates, betteraves).",
        incompatibleWith: ["Toucher de Soie"],
      },
      {
        name: "Toucher de Soie I",
        maxLevel: "I",
        tier: "situationnel",
        effect:
          "Récupère les champignons bruns/rouges, les feuilles et les herbes sans les détruire.",
        incompatibleWith: ["Fortune"],
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
    ],
    note: "Efficacité V + Fortune III = combo parfait pour récolter des centaines de blocs d'un coup.",
  },
  {
    id: "canne-a-peche",
    name: "Canne à pêche",
    icon: "🎣",
    category: "outil",
    slot: "Pêche",
    enchants: [
      {
        name: "Chance de la Mer III",
        maxLevel: "III",
        tier: "essentiel",
        effect:
          "Augmente la probabilité de pêcher des trésors (livres enchantés, selles, baguettes) de 2 % par niveau.",
      },
      {
        name: "Appât de la Mer III",
        maxLevel: "III",
        tier: "essentiel",
        effect:
          "Réduit le temps d'attente de 5 s par niveau (soit −15 s total). Accélère considérablement la pêche.",
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés. Idéal : la pêche génère de l'XP.",
      },
    ],
    note: "Chance de la Mer et Appât de la Mer sont compatibles et se cumulent. La combinaison des deux est optimale.",
  },
  {
    id: "cisailles",
    name: "Cisailles",
    icon: "✂️",
    category: "outil",
    slot: "Récolte",
    enchants: [
      {
        name: "Efficacité V",
        maxLevel: "V",
        tier: "essentiel",
        effect: "Tond les moutons et récolte les toiles, feuilles et herbes beaucoup plus vite.",
      },
      {
        name: "Indestructible III",
        maxLevel: "III",
        tier: "recommandé",
        effect: "Durabilité ×4. Les cisailles s'usent rapidement sans cet enchantement.",
      },
      {
        name: "Réparation I",
        maxLevel: "I",
        tier: "recommandé",
        effect: "Répare l'objet avec les orbes d'XP ramassés.",
      },
    ],
  },
];
