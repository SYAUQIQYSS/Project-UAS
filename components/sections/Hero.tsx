"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { TextType } from "@/components/ui/TextType";

const heroContent = {
  headline: "Halo, saya Muhammad Syauqi.",
  subheadline:
    "Saya adalah Mahasiswa Teknologi Informasi Semester 4 yang berfokus pada sesuatu yang indah dan estetika seperti desain, karena saya percaya keindahan adalah ide kita itu sendiri.",
  description:
    "Saya percaya teknologi dan desain adalah jembatan untuk menciptakan pengalaman yang bermakna, sehingga membuat visual yang awalnya terlihat biasa menjadi lebih hidup.",
  primaryCta: "Hubungi Saya",
  secondaryCta: "Lihat Skill",
};

const heroTags = [
  {
    label: "Creative Designer",
    className: "right-5 top-8 rotate-6 bg-[#D6FF00] text-[#0A0A0A] sm:right-8",
  },
  {
    label: "Streamer",
    className: "bottom-12 left-5 z-20 -rotate-6 bg-[#FF5C8D] text-[#0A0A0A] sm:left-8",
  },
  {
    label: "UI/UX Design",
    className: "left-6 top-24 -rotate-3 bg-[#65EFFF] text-[#0A0A0A] sm:left-10",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-screen w-full max-w-[1200px] grid-cols-1 content-end gap-8 px-5 pb-16 pt-28 sm:px-8 md:pb-20 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pb-24"
    >
      <div className="lg:col-span-12">
        <h1 className="max-w-[13ch] font-display text-[clamp(3.75rem,10vw,9.5rem)] uppercase leading-[0.9] text-[#F5F5F5] lg:max-w-[12ch]">
          <TextType
            text={heroContent.headline}
            typingSpeed={20}
            initialDelay={260}
            cursorCharacter="_"
            className="block"
          />
        </h1>
      </div>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-xl text-lg leading-8 text-[#F5F5F5] md:text-xl lg:col-span-3"
      >
        {heroContent.subheadline}
      </motion.p>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative min-h-[440px] overflow-hidden rounded-[28px] bg-[#E9E3DD] md:min-h-[60vh] lg:col-span-6"
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(10,10,10,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,10,0.08)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div className="absolute inset-x-8 bottom-0 h-[82%] rounded-t-full bg-[#111111] sm:inset-x-14" />
        <Image
          src="/images/profile.png"
          alt="Muhammad Syauqi Firdaus"
          width={408}
          height={612}
          priority
          className="absolute bottom-0 left-1/2 z-10 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain grayscale drop-shadow-2xl"
        />
        {heroTags.map((tag) => (
          <div
            key={tag.label}
            className={`absolute rounded-sm px-3 py-2 text-xs font-black uppercase tracking-[0.1em] shadow-xl transition-transform duration-300 hover:-translate-y-1 sm:px-4 sm:py-3 sm:text-sm ${tag.className}`}
          >
            {tag.label}
          </div>
        ))}
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-start gap-8 lg:col-span-3"
      >
        <p className="max-w-2xl text-base leading-8 text-[#9D9D9D] md:text-lg">
          {heroContent.description}
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto lg:w-full">
          <Button href="#contact">{heroContent.primaryCta}</Button>
          <Button href="#skills" variant="secondary">
            {heroContent.secondaryCta}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
