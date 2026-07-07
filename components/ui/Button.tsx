import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  const variants = {
    primary:
      "border-[#D6FF00] bg-transparent text-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#0A0A0A]",
    secondary:
      "border-white/15 bg-transparent text-[#F5F5F5] hover:border-[#D6FF00] hover:text-[#D6FF00]",
  };

  return (
    <a
      className={`group inline-flex min-h-12 items-center justify-center gap-3 border px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A] ${variants[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="h-px w-6 bg-current transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  );
}
