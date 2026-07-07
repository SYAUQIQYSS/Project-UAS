"use client";

import type { LucideIcon } from "lucide-react";
import { Brush, Clapperboard, Code2, MonitorCog, Paintbrush, Palette, Sparkles, Video } from "lucide-react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaCamera, FaMicrosoft, FaPhotoFilm, FaVideo } from "react-icons/fa6";
import { SiCoreldraw, SiDiscord, SiInstagram, SiRoblox, SiSteam, SiTiktok, SiYoutube } from "react-icons/si";
import { SectionHeading } from "@/components/ui/SectionHeading";

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  accent: string;
  skills: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Image Editing",
    icon: Brush,
    accent: "#D6FF00",
    skills: ["Canva", "Adobe Photoshop", "Affinity by Canva", "CorelDRAW"],
  },
  {
    title: "Video Editing",
    icon: Clapperboard,
    accent: "#65EFFF",
    skills: ["Adobe Premiere Pro", "CapCut", "TikTok", "Microsoft Clipchamp"],
  },
  {
    title: "Other Skills",
    icon: Sparkles,
    accent: "#FF5C8D",
    skills: [
      "UI/UX Design",
      "Discord Development",
      "Roblox Development",
      "Moderator TikTok Live",
      "Moderator YouTube Live",
      "Photography",
      "Videography",
      "PC Game Services",
      "Streamer",
    ],
  },
];

const allSkills = skillGroups.flatMap((group) => group.skills);

const skillIcons: Record<string, IconType | LucideIcon> = {
  Canva: Palette,
  "Adobe Photoshop": FaPhotoFilm,
  "Affinity by Canva": Paintbrush,
  CorelDRAW: SiCoreldraw,
  "Adobe Premiere Pro": FaVideo,
  CapCut: Clapperboard,
  TikTok: SiTiktok,
  "Microsoft Clipchamp": FaMicrosoft,
  "UI/UX Design": MonitorCog,
  "Discord Development": SiDiscord,
  "Roblox Development": SiRoblox,
  "Moderator TikTok Live": SiTiktok,
  "Moderator YouTube Live": SiYoutube,
  Photography: FaCamera,
  Videography: Video,
  "PC Game Services": SiSteam,
  Streamer: SiInstagram,
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 md:py-20 lg:px-10 lg:py-[120px]"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-12">
          <SectionHeading>Skills</SectionHeading>
        </div>

        <div className="relative -mx-5 overflow-hidden border-y border-white/10 py-5 sm:-mx-8 lg:col-span-12 lg:-mx-10">
          <div className="animate-marquee-left flex w-max gap-3 pr-3">
            {[...allSkills, ...allSkills].map((skill, index) => (
              <MarqueeSkill key={`${skill}-${index}`} skill={skill} hidden={index >= allSkills.length} />
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:col-span-12 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group min-h-[320px] border border-white/10 bg-[#111111]/80 p-5 transition-transform duration-300 hover:-translate-y-1 hover:bg-white/[0.05] md:p-6"
              >
                <div className="mb-8 flex items-center justify-between gap-4">
                  <h3 className="font-display text-5xl uppercase leading-none text-[#F5F5F5]">
                    {group.title}
                  </h3>
                  <span
                    className="flex size-12 items-center justify-center border border-white/10"
                    style={{ color: group.accent }}
                  >
                    <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillChip key={skill} skill={skill} />
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

function MarqueeSkill({ skill, hidden }: { skill: string; hidden: boolean }) {
  const Icon = skillIcons[skill] ?? Code2;

  return (
    <span
      aria-hidden={hidden}
      className="flex whitespace-nowrap border border-white/10 bg-[#111111] px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#F5F5F5]"
    >
      <Icon aria-hidden="true" className="mr-3 size-4 text-[#D6FF00]" />
      {skill}
    </span>
  );
}

function SkillChip({ skill }: { skill: string }) {
  const Icon = skillIcons[skill] ?? Code2;

  return (
    <li className="flex items-center gap-2 border border-white/10 px-3 py-2 text-sm text-[#9D9D9D] transition-colors duration-300 group-hover:border-white/20 group-hover:text-[#F5F5F5]">
      <Icon aria-hidden="true" className="size-4 text-[#D6FF00]" />
      {skill}
    </li>
  );
}
