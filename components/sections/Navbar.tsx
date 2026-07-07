"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const paddingY = useTransform(scrollY, [0, 120], [26, 12]);
  const backgroundColor = useTransform(
    scrollY,
    [0, 120],
    ["rgba(10,10,10,0)", "rgba(10,10,10,0.78)"],
  );
  const borderColor = useTransform(
    scrollY,
    [0, 120],
    ["rgba(255,255,255,0)", "rgba(255,255,255,0.08)"],
  );

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
      style={{ paddingTop: paddingY, paddingBottom: paddingY, backgroundColor, borderColor }}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto] items-center gap-5 px-5 sm:px-8 lg:grid-cols-12 lg:px-10"
      >
        <a
          href="#home"
          className="min-w-0 truncate text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F5F5] transition-colors hover:text-[#D6FF00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A] sm:text-sm lg:col-span-5"
        >
          Muhammad Syauqi Firdaus
        </a>

        <div className="flex items-center justify-end gap-4 sm:gap-8 lg:col-span-7">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[#9D9D9D] transition-colors hover:text-[#F5F5F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A] sm:text-sm"
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-[#D6FF00] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
