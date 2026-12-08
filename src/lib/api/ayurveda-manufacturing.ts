import { apiFetch, type ApiResponse } from "./fetcher";
import { toFaq } from "./faq";
import { sanitize } from "@/lib/sanitize";
import type { FaqData } from "@/types/faq";

// ─── Raw API shape ────────────────────────────────────────────────────────────
// Same `/pages/ayurveda-soap-manufacturing` endpoint as the live
// `/ayurveda-soap-manufacturing` page, but the backend has since expanded its
// content with a redesign in mind: `asm_hero_section` gained separate
// cta/brochure fields and an `asm_form_section` + `asm_process_section` were
// added. This fetcher reads the expanded shape for the new page build.

type AyurvedaManufacturingApiResponse = {
  title: string;
  seo: {
    title: string | null;
    description: string | null;
    keywords: string | null;
    index: boolean;
  };
  content: {
    asm_hero_section: {
      tag: string;
      title: string;
      desc: string;
      image: string;
      cta_text: string | null;
      cta_link: string | null;
      brochure_text: string;
      brochure_file: string | null;
    };
    asm_form_section: {
      title: string;
      sub_title: string;
      button_text: string;
      requirement_options: { label: string }[];
    };
    asm_domestic_section: {
      image: string;
      tag: string;
      title: string;
      desc: string;
    };
    asm_capabilities_section: {
      tag: string;
      title: string;
      items: { image: string; title: string; desc: string }[];
    };
    asm_process_section: {
      tag: string;
      title: string;
      desc: string;
      items: { title: string; desc: string }[];
    };
    asm_formulations_section: {
      image: string;
      tag: string;
      title: string;
      desc: string;
      button_text: string;
      file: string | null;
    };
    asm_brand_section: {
      tag: string;
      title: string;
      desc: string;
      button_text: string;
      button_link: string;
      items: { icon: string; title: string; desc: string }[];
    };
    asm_why_section: {
      tag: string;
      title: string;
      items: { icon: string; title: string; desc: string }[];
    };
    asm_facilities_section: {
      image: string;
      tag: string;
      title: string;
      desc: string;
      button_text: string;
      button_link: string;
      items: { title: string; desc: string }[];
    };
    asm_quality_section: {
      tag: string;
      title: string;
      desc: string;
      button_text: string;
      button_link: string;
      items: { text: string }[];
    };
    asm_faq_section: {
      tag: string;
      title: string;
      sub_title: string;
      items: { title: string; desc: string }[];
    };
    asm_cta_section: {
      tag: string;
      title: string;
      button_text: string;
      button_link: string;
    };
  };
};

// ─── Transformed shape ────────────────────────────────────────────────────────

export type AyurvedaManufacturingPageData = {
  pageTitle: string;
  seo: {
    title: string | null;
    description: string | null;
    keywords: string | null;
    index: boolean;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: string | null;
    button?: { label: string; href: string };
    secondaryButton?: { label: string; href: string; external?: boolean };
  };
  form: {
    title: string;
    subtitle: string;
    submitLabel: string;
  };
  domestic: {
    eyebrow: string;
    heading: string;
    description: string;
    layout: "split-left";
    media: { type: "image"; src: string; alt: string };
  };
  capabilities: {
    eyebrow: string;
    title: string;
    items: { image: string; title: string; description: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; description: string }[];
  };
  formulations: {
    eyebrow: string;
    heading: string;
    description: string;
    layout: "split-right";
    media: { type: "image"; src: string; alt: string };
    actions?: { label: string; href: string; external?: boolean; variant: "primary" }[];
  };
  brand: {
    eyebrow: string;
    heading: string;
    description: string;
    items: { icon: string; title: string; description: string }[];
    button?: { label: string; href: string };
  };
  why: {
    eyebrow: string;
    title: string;
    items: { icon: string; title: string; description: string }[];
  };
  facilities: {
    eyebrow: string;
    title: string;
    description: string;
    items: { image: string; title: string; description: string }[];
    button?: { label: string; href: string };
  };
  quality: {
    eyebrow: string;
    title: string;
    description: string;
    items: { text: string }[];
    button?: { label: string; href: string };
  };
  faq: FaqData;
  cta: {
    eyebrow: string;
    title: string;
    button: { label: string; href: string };
  };
};

// Collapses literal "\r\n" line breaks the CMS sometimes leaves in plain-text fields.
function cleanText(text: string): string {
  return text.replace(/\r?\n/g, " ").trim();
}

// ─── Fetcher ──────────────────────────────────────────────────────────────────

export async function getAyurvedaManufacturingPage(): Promise<AyurvedaManufacturingPageData> {
  const { data } = await apiFetch<ApiResponse<AyurvedaManufacturingApiResponse>>(
    "/pages/ayurveda-soap-manufacturing",
    { revalidate: 3600, tags: ["ayurveda-manufacturing"] },
  );

  const hero = data.content.asm_hero_section;
  const form = data.content.asm_form_section;
  const domestic = data.content.asm_domestic_section;
  const capabilities = data.content.asm_capabilities_section;
  const process = data.content.asm_process_section;
  const formulations = data.content.asm_formulations_section;
  const brand = data.content.asm_brand_section;
  const why = data.content.asm_why_section;
  const facilities = data.content.asm_facilities_section;
  const quality = data.content.asm_quality_section;
  const faq = data.content.asm_faq_section;
  const cta = data.content.asm_cta_section;

  return {
    pageTitle: data.title,
    seo: data.seo,

    hero: {
      eyebrow: hero.tag,
      title: hero.title,
      description: cleanText(hero.desc),
      image: hero.image,
      button: hero.cta_text ? { label: hero.cta_text, href: "#tpm-enquiry-form" } : undefined,
      secondaryButton: hero.brochure_file
        ? { label: hero.brochure_text, href: hero.brochure_file, external: true }
        : undefined,
    },

    form: {
      title: form.title,
      subtitle: form.sub_title,
      submitLabel: form.button_text,
    },

    domestic: {
      eyebrow: domestic.tag,
      heading: domestic.title,
      description: cleanText(domestic.desc),
      layout: "split-left",
      media: { type: "image", src: domestic.image, alt: domestic.title },
    },

    capabilities: {
      eyebrow: capabilities.tag,
      title: sanitize(capabilities.title),
      items: capabilities.items.map((item) => ({
        image: item.image,
        title: item.title,
        description: item.desc,
      })),
    },

    process: {
      eyebrow: process.tag,
      title: sanitize(process.title),
      description: cleanText(process.desc),
      items: process.items.map((item) => ({
        title: item.title,
        description: cleanText(item.desc),
      })),
    },

    formulations: {
      eyebrow: formulations.tag,
      heading: formulations.title,
      description: cleanText(formulations.desc),
      layout: "split-right",
      media: { type: "image", src: formulations.image, alt: formulations.title },
      actions: formulations.file
        ? [{ label: formulations.button_text, href: formulations.file, external: true, variant: "primary" }]
        : undefined,
    },

    brand: {
      eyebrow: brand.tag,
      heading: brand.title,
      description: cleanText(brand.desc),
      items: brand.items.map((item) => ({
        icon: item.icon,
        title: item.title,
        description: item.desc,
      })),
      // Jumps to this page's own inline hero form instead of the CMS's
      // button_link ("/contact-us") — same reasoning as the TPM page build.
      button: brand.button_text ? { label: brand.button_text, href: "#tpm-enquiry-form" } : undefined,
    },

    why: {
      eyebrow: why.tag,
      title: why.title,
      items: why.items.map((item) => ({
        icon: item.icon,
        title: item.title,
        description: cleanText(item.desc),
      })),
    },

    facilities: {
      eyebrow: facilities.tag,
      title: facilities.title,
      description: cleanText(facilities.desc),
      // The API gives one shared facility photo, not one per item.
      items: facilities.items.map((item) => ({
        image: facilities.image,
        title: item.title,
        description: cleanText(item.desc),
      })),
      button: facilities.button_text
        ? { label: facilities.button_text, href: facilities.button_link }
        : undefined,
    },

    quality: {
      eyebrow: quality.tag,
      title: quality.title,
      description: cleanText(quality.desc),
      items: quality.items,
      button: quality.button_text ? { label: quality.button_text, href: "#tpm-enquiry-form" } : undefined,
    },

    faq: toFaq({ title: faq.tag, sub_title: faq.title, desc: faq.sub_title, items: faq.items }),

    cta: {
      eyebrow: cta.tag,
      title: cta.title,
      button: { label: cta.button_text, href: "#tpm-enquiry-form" },
    },
  };
}
