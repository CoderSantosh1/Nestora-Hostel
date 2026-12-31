'use client';
const live: any = {};
const NESTORA_FONTS = {"stylesheet":"https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Nunito+Sans:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap","classes":{"heading":"font-['Outfit',Georgia,serif]","accent":"font-['Lora',Georgia,serif]","body":"font-['Nunito_Sans',system-ui,sans-serif]"}};
const PAGE_SECTION_ORDER = ["home", "about", "rooms", "stays", "spaces", "community", "facilities", "contact"];
type SocialIconKey = "instagram" | "facebook" | "youtube" | "twitter";
type AboutStatItem = { id?: string; target: number; suffix?: string; line1: string; line2: string };
function getImageSrc(key: any) {
  if (typeof key !== "string" || !key) return "";
  if (/^(https?:|blob:|data:)/i.test(key) || key.startsWith("assets/")) return key;
  if (key.startsWith("/images/") || key.startsWith("/videos/")) return "assets" + key;
  return (live.images && live.images[key]) || (live.videos && live.videos[key]) || key;
}
function getVideoSrc(key: any) { return getImageSrc(key); }
function ensureNestoraTheme() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("nestora-fonts")) {
    const link = document.createElement("link");
    link.id = "nestora-fonts";
    link.rel = "stylesheet";
    link.href = NESTORA_FONTS.stylesheet;
    document.head.appendChild(link);
  }
  if (document.getElementById("nestora-theme")) return;
  const style = document.createElement("style");
  style.id = "nestora-theme";
  style.textContent = "[data-site-theme-root]{font-family:var(--font-body,'Nunito Sans',system-ui,sans-serif);color:var(--foreground,#F1F0F7);background:var(--hero-bg,#101423)}[data-site-theme-root] h1,[data-site-theme-root] h2,[data-site-theme-root] h3,[data-site-theme-root] h4,[data-site-theme-root] h5,[data-site-theme-root] h6{font-family:var(--font-heading,'Outfit',system-ui,sans-serif)}";
  document.head.appendChild(style);
}
import { mapThemeUploadAssetsInData } from "../../../lib/nestoraHostelAssets";
function normalizePackMedia(value: any): any {
  if (typeof value === "string") {
    const t = value.trim();
    if (/^assets\//i.test(t) && /\.(webp|png|jpe?g|gif|svg|avif|mp4|webm)(\?|$)/i.test(t)) return t.replace(/^assets\//i, "");
    return value;
  }
  if (Array.isArray(value)) return value.map(normalizePackMedia);
  if (value && typeof value === "object") {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) out[k] = normalizePackMedia(v);
    return out;
  }
  return value;
}
function mergePackContent(incoming: any, defaults: any) {
  const base = { ...defaults };
  const srcIn = incoming && typeof incoming === "object" ? incoming : {};
  for (const [k, v] of Object.entries(srcIn)) {
    if (v == null || v === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
      base[k] = { ...base[k], ...v };
    } else {
      base[k] = v;
    }
  }
  return mapThemeUploadAssetsInData(normalizePackMedia(base));
}
function boot(content: any, defaults: any) {
  ensureNestoraTheme();
  live.images = mapThemeUploadAssetsInData(normalizePackMedia({"logo": "assets/images/nestora-logo.webp", "loungePoster": "assets/images/about-lounge.webp"}));
  live.videos = {"heroHostel":"assets/videos/hero-hostel.mp4"};
  return mergePackContent(content, defaults);
}


import React from "react";
import { LayoutGroup, MotionConfig } from "framer-motion";

interface MotionProviderProps {
  children: React.ReactNode;
}

function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>{children}</LayoutGroup>
    </MotionConfig>
  );
}


import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function StayPlansSection() {
  const [activeSide, setActiveSide] = useState<string>(
    live.stayPlans.options[0]?.id ?? "students"
  );

  const scrollToContact = () => {
    document
      .getElementById(live.contact.sectionId)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id={live.stayPlans.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[var(--hero-bg,#101423)] border-t border-[#28305C] overflow-hidden"
    >
      {/* Split stay plan showcase */}
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#28305C]/75">
        {live.stayPlans.options.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={() => setActiveSide(card.id)}
            onClick={scrollToContact}
            className="group relative min-w-0 min-h-[260px] sm:min-h-[340px] md:min-h-[380px] lg:min-h-[430px] xl:min-h-[470px] overflow-hidden bg-[var(--hero-bg,#101423)] cursor-pointer"
          >
            {activeSide === card.id && (
              <motion.div
                layoutId="stay-plan-active-accent"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className="absolute inset-x-0 top-0 h-[2px] bg-[var(--primary-bg,#FFA183)] z-20 pointer-events-none"
                aria-hidden="true"
              />
            )}

            <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
              src={getImageSrc(card.image)}
              alt={card.alt}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--hero-bg,#101423)] via-[var(--hero-bg,#101423)]/60 to-transparent pointer-events-none" />

            <div className="absolute bottom-3 sm:bottom-5 lg:bottom-6 left-4 xl:left-6 z-10">
              <p className="text-sm uppercase tracking-[0.16em] text-[var(--primary-bg,#FFA183)]">
                {card.eyebrow}
              </p>
              <h2
                className={`mt-1 sm:mt-2 ${NESTORA_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.06em] text-[#FFFFFF] leading-none`}
              >
                {card.title}
              </h2>
              <a
                href={card.ctaHref}
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="mt-2 sm:mt-3.5 inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-[var(--primary-bg,#FFA183)] group-hover:text-[#FFFFFF] transition-colors"
              >
                <span>{card.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "stays",
  "options": [
    {
      "id": "students",
      "eyebrow": "01 / LONG STAY",
      "title": "STUDENTS",
      "image": "assets/images/stay-students.webp",
      "alt": "Students sharing a laptop and laughing",
      "ctaLabel": "Contact Us",
      "ctaHref": "#contact"
    },
    {
      "id": "backpackers",
      "eyebrow": "02 / SHORT STAY",
      "title": "BACKPACKERS",
      "image": "assets/images/stay-backpackers.webp",
      "alt": "Travellers planning their day around a table",
      "ctaLabel": "Contact Us",
      "ctaHref": "#contact"
    }
  ]
};
export default function NestoraStayPlans1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.stayPlans = data; if (!live.contact) live.contact = { sectionId: "contact" }; const view = <StayPlansSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(NestoraStayPlans1 as any).editorFields = ["sectionId","options"];
(NestoraStayPlans1 as any).defaults = DEFAULTS;
