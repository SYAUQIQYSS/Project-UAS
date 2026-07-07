"use client";

import type { LucideIcon } from "lucide-react";
import { Camera, ExternalLink, HeartHandshake, Music2, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

type ContactItem = {
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon;
  accent: string;
};

const contactItems: ContactItem[] = [
  {
    label: "Instagram",
    value: "https://www.instagram.com/qyss_zzz/",
    href: "https://www.instagram.com/qyss_zzz/",
    icon: Camera,
    accent: "#FF5C8D",
  },
  {
    label: "TikTok",
    value: "https://www.tiktok.com/@qyss_aja",
    href: "https://www.tiktok.com/@qyss_aja",
    icon: Music2,
    accent: "#65EFFF",
  },
  {
    label: "WhatsApp",
    value: "0882006153989",
    icon: Phone,
    accent: "#D6FF00",
  },
  {
    label: "Support",
    value: "https://saweria.co/profile",
    href: "https://saweria.co/profile",
    icon: HeartHandshake,
    accent: "#FF9E3D",
  },
];

const contactContent = {
  headline: "TODO",
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-[120px]"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-12">
          <SectionHeading>Contact</SectionHeading>
        </div>

        <div className="lg:col-span-7">
          <p className="font-display text-[clamp(5rem,14vw,13rem)] uppercase leading-[0.85] text-[#D6FF00]">
            {contactContent.headline}
          </p>
        </div>

        <div className="grid gap-3 lg:col-span-5">
          {contactItems.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <>
                <span
                  className="flex size-12 shrink-0 items-center justify-center border border-white/10"
                  style={{ color: item.accent }}
                >
                  <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm uppercase tracking-[0.16em] text-[#9D9D9D]">
                    {item.label}
                  </span>
                  <span className="mt-2 block break-words text-lg font-medium text-[#F5F5F5] sm:text-xl">
                    {item.value}
                  </span>
                </span>
                {item.href ? (
                  <ExternalLink
                    aria-hidden="true"
                    className="shrink-0 text-[#9D9D9D] transition-colors duration-300 group-hover:text-[#D6FF00]"
                    size={20}
                    strokeWidth={1.8}
                  />
                ) : null}
              </>
            );

            return (
              <motion.div
                key={item.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 border border-white/10 bg-[#111111] p-5 transition-transform duration-300 hover:-translate-y-1 hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF00] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0A] sm:p-6"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 border border-white/10 bg-[#111111] p-5 sm:p-6">
                    {content}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
