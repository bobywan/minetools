type BadgeVariant = "brand" | "accent" | "gold" | "neutral";

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variantClasses: Record<BadgeVariant, string> = {
  brand:
    "bg-brand-950 text-brand-400 border border-brand-800",
  accent:
    "bg-accent-950 text-accent-400 border border-accent-800",
  gold:
    "bg-gold-950 text-gold-400 border border-gold-800",
  neutral:
    "bg-neutral-800 text-neutral-300 border border-neutral-700",
};

export default function Badge({ children, variant = "neutral", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
