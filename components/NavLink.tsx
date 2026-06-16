"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  icon: string;
};

export default function NavLink({ href, children, icon }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
        isActive
          ? "bg-brand-950 text-brand-400 border border-brand-800"
          : "text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800"
      }`}
    >
      <span
        className={`text-base transition-transform duration-150 group-hover:scale-110 ${isActive ? "" : "grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100"}`}
        aria-hidden
      >
        {icon}
      </span>
      <span>{children}</span>
      {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400" aria-hidden />}
    </Link>
  );
}
