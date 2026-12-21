/* eslint-disable @typescript-eslint/no-explicit-any */
import { fromCms, mediaUrl } from "@/lib/cms/client";
import {
  hero as staticHero,
  stats as staticStats,
  whatDrivesUs,
  whatMakesUsBetter,
  groupCredibility,
  qcddBand,
  homeFeatureBlocks,
} from "@/content/company";

export type HeroCta = { label: string; href: string };
export type HeroQuickAccess = { icon: string; label: string; sub: string; href: string };
export type HeroSlide = {
  line1: string;
  line2?: string;
  sub: string;
  image: string;
  alt?: string;
  video?: string;
};

export type HomeData = {
  hero: {
    eyebrow: string;
    h1: string;
    sub: string;
    primaryCta: HeroCta;
    secondaryCta: HeroCta;
    quickAccess: HeroQuickAccess[];
    media: { video: string; poster: string; posterAlt: string };
    slides?: HeroSlide[];
  };
  whoImage?: string;
  stats: { value?: number; text?: string; prefix?: string; suffix?: string; label: string }[];
  whatDrivesUs: { eyebrow: string; heading: string; body: string[] };
  whatMakesUsBetter: { title: string; desc: string; icon: string }[];
  groupCredibility: string;
  qcddBand: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: { label: string; href: string };
  };
  homeFeatureBlocks: {
    eyebrow: string;
    heading: string;
    body: string[];
    bullets: string[];
    cta: { label: string; href: string };
    image: string;
    imageAlt: string;
  }[];
  // 3D Interactive Showcase
  showcaseModels?: any;
  showcaseEyebrow?: string;
  showcaseHeading?: string;
  showcaseDescription?: string;
  // Project Gallery
  galleryImages?: any;
  galleryEyebrow?: string;
  galleryHeading?: string;
  galleryDescription?: string;
  // Certifications section
  certEyebrow?: string;
  certHeading?: string;
  certDescription?: string;
  certDisplayMode?: "both" | "marquee" | "grid";
  certifications?: {
    badgeCode: string;
    title?: string;
    authority?: string;
    status?: string;
    scope?: string;
    logo?: string;
    logoUrl?: string;
    verifyUrl?: string;
  }[];
  certCtaLabel?: string;
  certCtaHref?: string;
  certCtaDesc?: string;
};

const staticHome = (): HomeData => ({
  hero: {
    eyebrow: staticHero.eyebrow,
    h1: staticHero.h1,
    sub: staticHero.sub,
    primaryCta: { ...staticHero.primaryCta },
    secondaryCta: { ...staticHero.secondaryCta },
    quickAccess: staticHero.quickAccess.map((q) => ({ ...q })),
    media: { ...staticHero.media },
  },
  stats: staticStats as any,
  whatDrivesUs: { ...whatDrivesUs, body: [...whatDrivesUs.body] },
  whatMakesUsBetter: whatMakesUsBetter.map((c) => ({ ...c })),
  groupCredibility,
  qcddBand: { ...qcddBand, cta: { ...qcddBand.cta } },
  homeFeatureBlocks: homeFeatureBlocks.map((b) => ({
    eyebrow: b.eyebrow,
    heading: b.heading,
    body: [...b.body],
    bullets: [...b.bullets],
    cta: { ...b.cta },
    image: b.image,
    imageAlt: b.imageAlt,
  })),
});

export async function getHome(): Promise<HomeData> {
  return fromCms(async (payload) => {
    const g: any = await payload.findGlobal({ slug: "home", depth: 2 });
    if (!g || !g.heroH1) return null;
    const fallback = staticHome();

    // Helper to resolve an upload relationship whether it came back as a populated object or a raw ID
    const resolveMediaDoc = async (value: unknown): Promise<any> => {
      if (!value) return null;
      if (typeof value === "object") return value;
      if (typeof value === "number" || typeof value === "string") {
        try {
          return await payload.findByID({ collection: "media", id: value });
        } catch {
          return null;
        }
      }
      return null;
    };

    const resolvedHeroVideo = (await resolveMediaDoc(g.heroVideoFile)) || g.heroVideoFile;
    const resolvedHeroPoster = (await resolveMediaDoc(g.heroImage)) || g.heroImage;
    const resolvedWhoImage = (await resolveMediaDoc(g.whoImage)) || g.whoImage;

    const resolvedSlides = (g.heroSlides ?? []).length > 0
      ? await Promise.all(
          (g.heroSlides as any[]).map(async (s: any) => {
            const imgDoc = await resolveMediaDoc(s.image);
            const vidDoc = await resolveMediaDoc(s.videoFile);
            return {
              line1: s.line1,
              line2: s.line2 || "",
              sub: s.sub || "",
              image: mediaUrl(imgDoc) || s.imagePath || "/images/hero-bg.jpg",
              alt: imgDoc?.alt || s.line1,
              video: mediaUrl(vidDoc) || s.videoPath || undefined,
            };
          }),
        )
      : undefined;

    const resolvedFeatureBlocks = await Promise.all(
      (g.featureBlocks ?? []).map(async (b: any, i: number) => {
        const imgDoc = await resolveMediaDoc(b.image);
        return {
          eyebrow: b.eyebrow || "",
          heading: b.heading,
          body: (b.body ?? []).map((p: any) => p.paragraph),
          bullets: (b.bullets ?? []).map((v: any) => v.value),
          cta: { label: b.ctaLabel || "", href: b.ctaHref || "#" },
          image: mediaUrl(imgDoc) || fallback.homeFeatureBlocks[i]?.image || "/images/feature-hvac.svg",
          imageAlt: imgDoc?.alt || b.heading,
        };
      }),
    );

    const resolvedGalleryImages = await Promise.all(
      (g.galleryImages ?? []).map(async (item: any) => {
        const imgDoc = await resolveMediaDoc(item.image);
        const resolvedUrl = mediaUrl(imgDoc) || (typeof item.image === "string" ? item.image : "");
        const fallbackAlt = imgDoc?.alt || item.title || "Adam Technical Services Qatar Project";
        return {
          id: item.id,
          title: item.title || item.altText || fallbackAlt,
          altText: item.altText || fallbackAlt,
          image: imgDoc || (resolvedUrl ? { url: resolvedUrl, alt: fallbackAlt } : null),
          src: resolvedUrl,
        };
      }),
    );

    const resolvedShowcaseModels = await Promise.all(
      (g.showcaseModels ?? []).map(async (m: any) => {
        const imgDoc = await resolveMediaDoc(m.modelImage);
        return {
          id: m.id,
          modelName: m.modelName,
          modelTitle: m.modelTitle,
          modelDescription: m.modelDescription,
          modelImage: mediaUrl(imgDoc) || (typeof m.modelImage === "string" ? m.modelImage : undefined),
        };
      }),
    );

    const resolvedCertifications = await Promise.all(
      (g.certifications ?? []).map(async (c: any) => {
        const logoDoc = await resolveMediaDoc(c.logo);
        return {
          badgeCode: c.badgeCode,
          title: c.title,
          authority: c.authority,
          status: c.status,
          scope: c.scope,
          logo: mediaUrl(logoDoc) || c.logoUrl || "",
          logoUrl: c.logoUrl,
          verifyUrl: c.verifyUrl,
        };
      }),
    );

    return {
      hero: {
        eyebrow: typeof g.heroEyebrow === "string" ? g.heroEyebrow.trim() : "",
        h1: typeof g.heroH1 === "string" && g.heroH1.trim() ? g.heroH1.trim() : fallback.hero.h1,
        sub: typeof g.heroSub === "string" ? g.heroSub.trim() : "",
        primaryCta: {
          label: g.primaryCtaLabel || fallback.hero.primaryCta.label,
          href: g.primaryCtaHref || fallback.hero.primaryCta.href,
        },
        secondaryCta: {
          label: g.secondaryCtaLabel || fallback.hero.secondaryCta.label,
          href: g.secondaryCtaHref || fallback.hero.secondaryCta.href,
        },
        quickAccess: (g.quickAccess ?? []).length > 0
          ? (g.quickAccess as any[]).map((q: any) => ({
              icon: q.icon || "shield",
              label: q.label,
              sub: q.sub || "",
              href: q.href || "#",
            }))
          : fallback.hero.quickAccess,
        media: {
          video: mediaUrl(resolvedHeroVideo) || g.heroVideo || "",
          poster: mediaUrl(resolvedHeroPoster) || fallback.hero.media.poster,
          posterAlt: resolvedHeroPoster?.alt || fallback.hero.media.posterAlt,
        },
        slides: resolvedSlides,
      },
      whoImage: mediaUrl(resolvedWhoImage),
      stats: (g.stats ?? fallback.stats).map((s: any) => ({
        value: s.value ?? undefined,
        text: s.text || undefined,
        prefix: s.prefix || "",
        suffix: s.suffix || "",
        label: s.label,
      })),
      whatDrivesUs: {
        eyebrow: g.whoEyebrow || fallback.whatDrivesUs.eyebrow,
        heading: g.whoHeading || fallback.whatDrivesUs.heading,
        body: (g.whoBody ?? []).length > 0
          ? (g.whoBody as any[]).map((p: any) => p.paragraph)
          : fallback.whatDrivesUs.body,
      },
      whatMakesUsBetter: (g.differentiators ?? []).length > 0
        ? (g.differentiators as any[]).map((c: any) => ({
            title: c.title,
            desc: c.desc,
            icon: c.icon || "team",
          }))
        : fallback.whatMakesUsBetter,
      groupCredibility: g.credibilityQuote || fallback.groupCredibility,
      qcddBand: {
        eyebrow: g.qcddEyebrow || fallback.qcddBand.eyebrow,
        heading: g.qcddHeading || fallback.qcddBand.heading,
        body: g.qcddBody || fallback.qcddBand.body,
        cta: {
          label: g.qcddCtaLabel || fallback.qcddBand.cta.label,
          href: g.qcddCtaHref || fallback.qcddBand.cta.href,
        },
      },
      homeFeatureBlocks: resolvedFeatureBlocks,
      showcaseModels: resolvedShowcaseModels,
      showcaseEyebrow: g.showcaseEyebrow,
      showcaseHeading: g.showcaseHeading,
      showcaseDescription: g.showcaseDescription,
      galleryImages: resolvedGalleryImages,
      galleryEyebrow: g.galleryEyebrow,
      galleryHeading: g.galleryHeading,
      galleryDescription: g.galleryDescription,
      certEyebrow: g.certEyebrow,
      certHeading: g.certHeading,
      certDescription: g.certDescription,
      certDisplayMode: g.certDisplayMode || "both",
      certifications: resolvedCertifications,
      certCtaLabel: g.certCtaLabel,
      certCtaHref: g.certCtaHref,
      certCtaDesc: g.certCtaDesc,
    };
  }, staticHome());
}
