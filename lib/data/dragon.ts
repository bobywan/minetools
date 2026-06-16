export type Priority = "indispensable" | "recommandé" | "optionnel";

export type EquipmentItem = {
  name: string;
  icon: string;
  priority: Priority;
  tip: string;
};

export type Enchantment = {
  item: string;
  icon: string;
  enchantments: { name: string; level: string; effect: string }[];
};

export type Step = {
  title: string;
  description: string;
  tip?: string;
};

export type CombatPhase = {
  id: string;
  title: string;
  description: string;
  steps: string[];
  warning?: string;
};

export type Reward = {
  name: string;
  icon: string;
  description: string;
};

export const equipment: EquipmentItem[] = [
  {
    name: "Armure en diamant / nétherite",
    icon: "🛡️",
    priority: "indispensable",
    tip: "Nétherite préférable, mais diamant complet suffit. Protège des explosions des cristaux.",
  },
  {
    name: "Épée en diamant / nétherite",
    icon: "⚔️",
    priority: "indispensable",
    tip: "Inflige des dégâts au dragon lors de ses passages au-dessus du portail.",
  },
  {
    name: "Arc + flèches (64+)",
    icon: "🏹",
    priority: "indispensable",
    tip: "Essentiel pour détruire les cristaux sur les piliers et toucher le dragon en vol.",
  },
  {
    name: "Nourriture (steak / pain doré x16+)",
    icon: "🥩",
    priority: "indispensable",
    tip: "Maintenir la régénération de vie. Apporte plus que nécessaire.",
  },
  {
    name: "Blocs (cobblestone x64+)",
    icon: "🧱",
    priority: "indispensable",
    tip: "Pour construire des tours et atteindre les cristaux protégés par des cages de fer.",
  },
  {
    name: "Potions de soin (x4+)",
    icon: "🧪",
    priority: "recommandé",
    tip: "Soin instantané II en secours d'urgence lors des charges du dragon.",
  },
  {
    name: "Potion de résistance au feu",
    icon: "🔥",
    priority: "recommandé",
    tip: "Protège du feu dans le Nether pendant le trajet et des dégâts de combustion.",
  },
  {
    name: "Bottes avec Chute de Plume",
    icon: "👢",
    priority: "recommandé",
    tip: "Le dragon peut te projeter en l'air. Chute de Plume IV peut te sauver la vie.",
  },
  {
    name: "Bouclier",
    icon: "🛡️",
    priority: "recommandé",
    tip: "Bloque les boules d'acide du dragon et les flèches des Endermites.",
  },
  {
    name: "Eau (seau)",
    icon: "🪣",
    priority: "optionnel",
    tip: "Amortit les chutes imprévues si tu n'as pas Chute de Plume.",
  },
  {
    name: "Torches / éclairage",
    icon: "🕯️",
    priority: "optionnel",
    tip: "La forteresse est sombre, utile pour explorer sans se perdre.",
  },
  {
    name: "Perles d'Ender (x10+)",
    icon: "🟢",
    priority: "optionnel",
    tip: "Téléportation rapide pour retraiter ou atteindre un pilier éloigné.",
  },
];

export const enchantments: Enchantment[] = [
  {
    item: "Armure complète",
    icon: "🛡️",
    enchantments: [
      { name: "Protection IV", level: "IV", effect: "Réduit tous les dégâts de 16 % par pièce" },
      { name: "Chute de Plume IV", level: "IV", effect: "Sur les bottes — survie aux projections" },
      {
        name: "Résistance au feu IV",
        level: "IV",
        effect: "Sur les bottes — alternative à la potion",
      },
    ],
  },
  {
    item: "Épée",
    icon: "⚔️",
    enchantments: [
      { name: "Tranchant V", level: "V", effect: "+3 dégâts par attaque" },
      { name: "Indestructible III", level: "III", effect: "Durabilité ×4" },
    ],
  },
  {
    item: "Arc",
    icon: "🏹",
    enchantments: [
      { name: "Puissance V", level: "V", effect: "+50 % de dégâts par flèche" },
      { name: "Infini I", level: "I", effect: "1 seule flèche dans l'inventaire suffit" },
      { name: "Piqûre IV", level: "IV", effect: "Incompatible avec Infini — préférer Infini" },
    ],
  },
];

export const portalSteps: Step[] = [
  {
    title: "Collecter des Larmes de Ghast",
    description:
      "Va dans le Nether et tue des Ghasts pour récupérer des Larmes de Ghast. Il t'en faut au moins 12 (une par Oeil d'Ender), prévoir 20+ car les Ghasts ne lâchent pas toujours leur larme.",
    tip: "Les Ghasts apparaissent dans les biomes Wasteland et Mer de lave. Utilise un arc depuis une distance sûre.",
  },
  {
    title: "Collecter de la Poudre de Blaze",
    description:
      "Tue des Blazes dans une Forteresse du Nether pour obtenir des Tiges de Blaze, que tu transformes en Poudre de Blaze (1 tige = 2 poudres). Il t'en faut 12 minimum.",
    tip: "Construis une plateforme au-dessus du générateur de Blazes pour les farmer en sécurité.",
  },
  {
    title: "Crafter les Yeux d'Ender",
    description:
      "Combine 1 Larme de Ghast + 1 Poudre de Blaze dans n'importe quelle case du crafting. Crafter 16 à 20 Yeux d'Ender : 12 pour activer le portail + des réserves pour localiser la forteresse.",
  },
  {
    title: "Localiser la Forteresse",
    description:
      "Tiens un Oeil d'Ender dans ta main et fais clic droit. Il s'envole vers la forteresse la plus proche et retombe (récupérable ~80 % du temps). Suis sa trajectoire en répétant l'opération jusqu'à ce qu'il pointe vers le bas : la forteresse est en dessous.",
    tip: "Les forteresses se trouvent généralement entre 1 000 et 3 000 blocs du spawn. Cherche à Y=30 environ une fois que l'oeil pointe vers le bas.",
  },
  {
    title: "Explorer la Forteresse et trouver la salle du Portail",
    description:
      "Creuse jusqu'à la forteresse et explore les couloirs. La salle du Portail de l'End est reconnaissable à ses blocs de portail disposés en cadre 5×5 dans une pièce avec une fontaine de lave.",
    tip: "La forteresse est un labyrinthe. Pose des torches d'un côté pour ne pas te perdre.",
  },
  {
    title: "Activer le Portail de l'End",
    description:
      "Place un Oeil d'Ender dans chacune des 12 cases du cadre du portail (certaines peuvent déjà être remplies à la génération). Dès le 12e Oeil posé, le portail s'active avec un son caractéristique.",
    tip: "Ne saute pas dedans immédiatement — prépare-toi en surface d'abord (inventaire, nourriture, potions).",
  },
];

export const combatPhases: CombatPhase[] = [
  {
    id: "cristaux",
    title: "Phase 1 — Détruire les Cristaux de l'End",
    description:
      "Les Cristaux de l'End au sommet des piliers d'obsidienne soignent le dragon en continu. Tu dois TOUS les détruire en priorité avant d'attaquer le dragon, sinon le combat sera interminable.",
    steps: [
      "À l'atterrissage, cours immédiatement vers les piliers et repère les cristaux (cubes roses lumineux au sommet).",
      "Tire des flèches sur les cristaux à distance — ils explosent à l'impact. Recule pour éviter l'explosion.",
      "Deux piliers ont des cristaux protégés par des cages de fer. Construis une tour en blocs jusqu'en haut et détruis la cage à la main, puis le cristal.",
      "Attention : le dragon peut charger pendant cette phase. Utilise ton bouclier ou plonge pour éviter.",
    ],
    warning:
      "Les explosions des cristaux infligent d'énormes dégâts. Ne reste JAMAIS sous un cristal que tu t'apprêtes à toucher.",
  },
  {
    id: "combat",
    title: "Phase 2 — Combattre le Dragon",
    description:
      "Une fois tous les cristaux détruits, concentre-toi sur le dragon. Il alterne entre des cercles aériens et des atterrissages sur le portail central.",
    steps: [
      "En vol : tire des flèches avec ton arc (Puissance V). Vise la tête pour des dégâts ×2. Il est immunisé aux flèches sur le corps sauf la tête.",
      "Lors des charges : le dragon charge en ligne droite et inflige des dégâts de contact massifs. Esquive latéralement ou utilise ton bouclier.",
      "Évite les boules d'acide violettes qu'il crache : elles laissent des nuages de particules qui infligent des dégâts continus. Recule immédiatement.",
      "Lors des atterrissages sur le portail : cours vers lui et frappe sa tête avec ton épée. C'est le seul moment où les dégâts de mêlée sont efficaces.",
    ],
    warning:
      "Ne tombe pas dans le vide autour des îles d'Obsidienne. La chute dans le néant est fatale et tu perdrais tout ton équipement.",
  },
  {
    id: "final",
    title: "Phase 3 — Coup Final",
    description:
      "Quand la vie du dragon est très basse, il voltige de plus en plus vite et reste moins longtemps posé. Continue la même stratégie : flèches en vol, épée à l'atterrissage.",
    steps: [
      "Maintiens ta vie haute avec de la nourriture. Ne prends pas de risques inutiles à cette étape.",
      "Quand le dragon est perché en finale, frappe sa tête à l'épée autant que possible.",
      "À sa mort, le dragon explose en une gerbe de particules violettes et fait apparaître le portail de retour.",
    ],
  },
];

export const rewards: Reward[] = [
  {
    name: "12 000 XP",
    icon: "✨",
    description:
      "La mort du dragon accorde 12 000 points d'expérience, de quoi monter de nombreux niveaux d'un coup.",
  },
  {
    name: "Oeuf de Dragon",
    icon: "🥚",
    description:
      "Apparaît sur le portail de retour. Trophée unique et non-fonctionnel. Pour le ramasser : pose un bloc à côté, casse-le, ramasse l'oeuf.",
  },
  {
    name: "Portail vers les îles extérieures",
    icon: "🌌",
    description:
      "Des portails End Gateway apparaissent sur les bords. Utilise une perle d'Ender pour les traverser et accéder aux Cités de l'End.",
  },
  {
    name: "Élytra (dans les Cités de l'End)",
    icon: "🪂",
    description:
      "Trouvé dans les vaisseaux des Cités de l'End accessibles via les îles extérieures. Permet de voler en planeur — l'un des objets les plus utiles du jeu.",
  },
  {
    name: "Équipement des Shulkers",
    icon: "📦",
    description:
      "Les Shulkers (créatures des Cités) lâchent des Carapaces de Shulker pour crafter des coffres qui conservent leur contenu à la mort.",
  },
];
