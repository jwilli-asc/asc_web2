import Link from "next/link";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "default" | "lg";
  children: React.ReactNode;
  className?: string;
};

export function Button({
  href,
  variant = "primary",
  size = "default",
  children,
  className = "",
}: ButtonProps) {
  const base =
    "inline-block rounded-lg font-sans text-center font-semibold transition-all duration-300 hover:shadow-lg hover:scale-[1.03]";

  const sizes = {
    default: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] text-white",
    secondary: "bg-brand-blue text-white hover:opacity-90",
    outline: "border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white",
  };

  return (
    <Link
      href={href}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
