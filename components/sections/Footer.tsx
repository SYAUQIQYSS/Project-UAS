import Image from "next/image";
import { SiInstagram, SiTiktok } from "react-icons/si";
import { HeartHandshake } from "lucide-react";

const footerContent = {
  name: "Muhammad Syauqi Firdaus",
  role: "Creative Designer",
  copyright: "© 2026 Muhammad Syauqi",
  text: "Designed with passion for creativity and visual experiences.",
};

const footerNavigation = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const footerLinks = [
  { label: "Instagram", href: "https://www.instagram.com/qyss_zzz/", icon: SiInstagram },
  { label: "TikTok", href: "https://www.tiktok.com/@qyss_aja", icon: SiTiktok },
  { label: "Support", href: "https://saweria.co/profile", icon: HeartHandshake },
];

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1400px] px-5 pb-8 pt-16 sm:px-8 md:pt-20 lg:px-10">
      <div className="relative overflow-hidden border-t border-white/10 bg-[#111111] p-5 sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:34px_34px]"
        />
        <div className="relative grid gap-10 lg:grid-cols-12">
          <a
            href="#home"
            className="group relative flex min-h-[300px] items-end overflow-hidden bg-[#E9E3DD] p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A] lg:col-span-4"
          >
            <Image
              src="/images/profile.png"
              alt="Muhammad Syauqi Firdaus"
              width={408}
              height={612}
              className="absolute bottom-0 left-1/2 h-[108%] w-auto max-w-none -translate-x-1/2 object-contain grayscale transition-transform duration-500 group-hover:scale-105"
            />
            <span className="relative z-10 bg-[#D6FF00] px-4 py-3 text-sm font-black uppercase tracking-[0.14em] text-[#0A0A0A] shadow-xl">
              {footerContent.role}
            </span>
          </a>

          <div className="flex flex-col justify-between gap-10 lg:col-span-8">
            <a
              href="#home"
              className="block font-display text-[clamp(4.5rem,12vw,13rem)] uppercase leading-[0.85] text-[#F5F5F5] transition-colors hover:text-[#D6FF00] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A]"
            >
              {footerContent.name}
            </a>

            <div className="grid gap-8 text-sm text-[#9D9D9D] md:grid-cols-[1fr_auto] md:items-end">
              <div className="space-y-8">
                <nav aria-label="Footer navigation" className="flex flex-wrap gap-3">
                  {footerNavigation.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="border border-white/10 px-4 py-3 uppercase tracking-[0.14em] transition-colors hover:border-[#D6FF00] hover:text-[#F5F5F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="flex flex-wrap gap-3">
                  {footerLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={item.label}
                        className="group flex size-14 items-center justify-center border border-white/10 text-[#F5F5F5] transition-colors hover:border-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#0A0A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A]"
                      >
                        <Icon aria-hidden="true" className="size-5" />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="max-w-sm space-y-3 md:text-right">
                <p>{footerContent.copyright}</p>
                <p>{footerContent.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
