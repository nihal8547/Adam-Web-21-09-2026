/* eslint-disable @typescript-eslint/no-explicit-any */
import { fromCms } from "@/lib/cms/client";
import { about, whyChooseUs, qcddPage, internationalWorking } from "@/content/company";

export type CoreValueItem = {
  icon: string;
  title: string;
  description: string;
  tag: string;
};

export type AboutData = {
  hero: { eyebrow: string; heading: string; body: string };
  story: { heading: string; body: string[] };
  mission: { heading: string; body: string };
  vision: { heading: string; body: string };
  coreValuesSection: {
    eyebrow: string;
    heading: string;
    description: string;
    items: CoreValueItem[];
  };
  whyChooseUs: { q: string; a: string }[];
};

export async function getAboutPage(): Promise<AboutData> {
  const fallback: AboutData = {
    hero: { ...about.hero },
    story: { heading: about.story.heading, body: [...about.story.body] },
    mission: { ...about.mission },
    vision: { ...about.vision },
    coreValuesSection: {
      eyebrow: about.coreValuesSection.eyebrow,
      heading: about.coreValuesSection.heading,
      description: about.coreValuesSection.description,
      items: about.coreValuesSection.items.map((item) => ({ ...item })),
    },
    whyChooseUs: whyChooseUs.map((f) => ({ q: f.q, a: f.a })),
  };
  return fromCms(async (payload) => {
    const g: any = await payload.findGlobal({ slug: "about-page", depth: 0 });
    if (!g || (!g.storyHeading && !(g.whyChooseUs ?? []).length && !(g.coreValues ?? []).length)) {
      return null;
    }
    const cmsCoreValues: CoreValueItem[] = (g.coreValues ?? [])
      .filter((v: any) => v && v.title && v.description)
      .map((v: any) => ({
        icon: v.icon || "shield",
        title: v.title,
        description: v.description,
        tag: v.tag || "Adam Core Value",
      }));
    return {
      hero: {
        eyebrow: g.heroEyebrow || fallback.hero.eyebrow,
        heading: g.heroHeading || fallback.hero.heading,
        body: g.heroBody || fallback.hero.body,
      },
      story: {
        heading: g.storyHeading || fallback.story.heading,
        body: (g.storyBody ?? []).map((p: any) => p.paragraph),
      },
      mission: {
        heading: g.missionHeading || fallback.mission.heading,
        body: g.missionBody || fallback.mission.body,
      },
      vision: {
        heading: g.visionHeading || fallback.vision.heading,
        body: g.visionBody || fallback.vision.body,
      },
      coreValuesSection: {
        eyebrow: g.coreValuesEyebrow || fallback.coreValuesSection.eyebrow,
        heading: g.coreValuesHeading || fallback.coreValuesSection.heading,
        description: g.coreValuesDescription || fallback.coreValuesSection.description,
        items: cmsCoreValues.length > 0 ? cmsCoreValues : fallback.coreValuesSection.items,
      },
      whyChooseUs: (g.whyChooseUs ?? []).map((f: any) => ({ q: f.q, a: f.a })),
    };
  }, fallback);
}

export type QcddData = {
  intro: string[];
  checklist: string[];
  timeline: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
};

export async function getQcddPage(): Promise<QcddData> {
  const fallback: QcddData = {
    intro: [...qcddPage.intro],
    checklist: [...qcddPage.checklist],
    timeline: qcddPage.timeline.map((t) => ({ title: t.title, desc: t.desc })),
    faqs: qcddPage.faqs.map((f) => ({ q: f.q, a: f.a })),
  };
  return fromCms(async (payload) => {
    const g: any = await payload.findGlobal({ slug: "qcdd-page", depth: 0 });
    if (!g || !(g.intro ?? []).length) return null;
    return {
      intro: (g.intro ?? []).map((p: any) => p.paragraph),
      checklist: (g.checklist ?? []).map((v: any) => v.value),
      timeline: (g.timeline ?? []).map((t: any) => ({ title: t.title, desc: t.desc })),
      faqs: (g.faqs ?? []).map((f: any) => ({ q: f.q, a: f.a })),
    };
  }, fallback);
}

export type ContactExtras = {
  eyebrow: string;
  heading: string;
  items: { title: string; desc: string }[];
};

export async function getContactPage(): Promise<ContactExtras> {
  const fallback: ContactExtras = {
    eyebrow: internationalWorking.eyebrow,
    heading: internationalWorking.heading,
    items: internationalWorking.items.map((i) => ({ title: i.title, desc: i.desc })),
  };
  return fromCms(async (payload) => {
    const g: any = await payload.findGlobal({ slug: "contact-page", depth: 0 });
    if (!g || !(g.internationalItems ?? []).length) return null;
    return {
      eyebrow: g.internationalEyebrow || fallback.eyebrow,
      heading: g.internationalHeading || fallback.heading,
      items: (g.internationalItems ?? []).map((i: any) => ({ title: i.title, desc: i.desc })),
    };
  }, fallback);
}

export type ServicesPageData = {
  hero: { eyebrow: string; heading: string; description: string };
  process: { eyebrow: string; heading: string };
};

export async function getServicesPage(): Promise<ServicesPageData> {
  const fallback: ServicesPageData = {
    hero: {
      eyebrow: "QCDD Approved Contractor · NFPA Compliant",
      heading: "Fire Protection, MEP Engineering & Leak Detection Services in Qatar",
      description:
        "Turnkey Qatar Civil Defence Department (QCDD) approved fire alarm installation, automatic sprinkler systems, fire pumps, underground pipe leak detection, and commercial HVAC engineering across Doha and Qatar.",
    },
    process: {
      eyebrow: "Execution Methodology",
      heading: "QCDD-Compliant Engineering & Handover Process",
    },
  };
  return fromCms(async (payload) => {
    const g: any = await payload.findGlobal({ slug: "services-page", depth: 0 });
    if (!g || !g.heroHeading) return null;
    return {
      hero: {
        eyebrow: g.heroEyebrow || fallback.hero.eyebrow,
        heading: g.heroHeading || fallback.hero.heading,
        description: g.heroDescription || fallback.hero.description,
      },
      process: {
        eyebrow: g.processEyebrow || fallback.process.eyebrow,
        heading: g.processHeading || fallback.process.heading,
      },
    };
  }, fallback);
}

