import NavLink from "@/components/NavLink";

const navItems = [
  { href: "/", icon: "🏠", label: "Accueil" },
  { href: "/minerais", icon: "⛏️", label: "Guide des Minerais" },
  { href: "/dragon", icon: "🐉", label: "Guide du Dragon" },
  { href: "/equipement", icon: "🛡️", label: "Guide de l'Équipement" },
  { href: "/portail", icon: "🟪", label: "Portail du Nether" },
  { href: "/potions", icon: "🧪", label: "Grimoire d'Alchimie" },
  { href: "/coordonnees", icon: "📍", label: "Registre des Coords" },
  { href: "/villageois", icon: "🧑‍🌾", label: "Échanges Villageois" },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 min-h-screen border-r border-neutral-800 bg-neutral-900 sticky top-0 h-screen overflow-y-auto">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-neutral-800">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl" aria-hidden>
            ⛏️
          </span>
          <div>
            <p className="text-neutral-50 font-bold text-base leading-tight tracking-tight">
              Minetools
            </p>
            <p className="text-neutral-500 text-xs">Outils pour Minecraft</p>
          </div>
        </div>
      </div>

      {/* Navigation principale */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Navigation principale">
        {navItems.map((item) => (
          <NavLink key={item.href} href={item.href} icon={item.icon}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Lien Design System en bas */}
      <div className="px-3 py-4 border-t border-neutral-800">
        <NavLink href="/design" icon="🎨">
          Design System
        </NavLink>
      </div>
    </aside>
  );
}
