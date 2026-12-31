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

function CommunitySection() {
  const [zoomState, setZoomState] = useState<{
    active: boolean;
    nx: number;
    ny: number;
  }>({ active: false, nx: 0.5, ny: 0.5 });

  const zoomScale = live.community.zoomScale;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setZoomState({ active: true, nx, ny });
  };

  const handleMouseLeave = () => {
    setZoomState({ active: false, nx: 0.5, ny: 0.5 });
  };

  const panX = zoomState.active
    ? `${(0.5 - zoomState.nx) * (zoomScale - 1) * 100}%`
    : "0%";
  const panY = zoomState.active
    ? `${(0.5 - zoomState.ny) * (zoomScale - 1) * 100}%`
    : "0%";

  return (
    <section
      id={live.community.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[var(--hero-bg,#101423)] border-t border-[#28305C] overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[340px] sm:min-h-[400px] md:min-h-[440px] lg:min-h-[480px] xl:min-h-[520px]">
        {/* Community zoom visual */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative min-w-0 lg:col-span-8 min-h-[240px] sm:min-h-[320px] lg:min-h-full overflow-hidden bg-[var(--hero-bg,#101423)] cursor-zoom-in"
        >
          <motion.img
            src={getImageSrc(live.community.image)}
            data-editor-media
            data-editor-media-type="image"
            data-editor-media-overlay="show"
            data-editor-media-src={getImageSrc(live.community.image)}
            alt={live.community.imageAlt}
            initial={false}
            animate={{
              scale: zoomState.active ? zoomScale : 1,
              x: panX,
              y: panY,
            }}
            transition={
              zoomState.active
                ? { duration: 0.14, ease: "easeOut" }
                : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-0 w-full h-full object-cover object-center origin-center will-change-transform"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[var(--hero-bg,#101423)]/20 via-transparent to-[var(--hero-bg,#101423)]/40 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--hero-bg,#101423)]/55 to-transparent pointer-events-none" />
        </motion.div>

        {/* Community info panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 lg:col-span-4 bg-[var(--hero-bg,#101423)] border-t lg:border-t-0 lg:border-l border-[var(--primary-bg,#FF7A59)]/40 px-4 xl:px-6 py-7 sm:py-10 lg:py-12 flex flex-col items-center justify-center text-center"
        >
          <h2
            className={`${NESTORA_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.1em] text-[#FFFFFF] leading-none`}
          >
            {live.community.title}
          </h2>

          <span
            className="w-12 h-[1.5px] bg-[var(--primary-bg,#FF7A59)] my-4 sm:my-5"
            aria-hidden="true"
          />

          <p
            className={`${NESTORA_FONTS.classes.accent} italic text-lg sm:text-[1.25rem] tracking-[0.03em] text-[#D3D6EC]`}
          >
            {live.community.tagline}
          </p>

          <a
            href={live.community.cta.href}
            className="group mt-7 sm:mt-8 inline-flex items-center gap-3 px-6 py-3 border border-[var(--primary-bg,#FF7A59)]/80 bg-[#28305C] hover:bg-[var(--primary-bg,#FF7A59)] text-[var(--primary-bg,#FFA183)] hover:text-[var(--hero-bg,#101423)] text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer"
          >
            <span>{live.community.cta.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "community",
  "title": "COMMUNITY",
  "tagline": "Rooftop evenings and new friends",
  "zoomScale": 2.4,
  "image": "assets/images/community-rooftop.webp",
  "imageAlt": "Hostel residents enjoying music on the rooftop",
  "cta": {
    "label": "BOOK A VISIT",
    "href": "#contact"
  }
};
export default function NestoraCommunity1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.community = data; const view = <CommunitySection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(NestoraCommunity1 as any).editorFields = ["sectionId","title","tagline","zoomScale","image","imageAlt","cta"];
(NestoraCommunity1 as any).defaults = DEFAULTS;
