import type { ThirdPartyManufacturingPayload } from "@/lib/actions/third-party-manufacturing";

export interface TpmHeroFormSectionProps {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: string | null;
    /** Optional primary CTA — omitted entirely when the CMS has none set. */
    button?: { label: string; href: string; external?: boolean };
    /** Optional second CTA next to the primary button, e.g. a brochure download. */
    secondaryButton?: { label: string; href: string; external?: boolean };
  };
  form: {
    title: string;
    subtitle: string;
    submitLabel: string;
  };
  pageName: string;
  pageUrl: string;
  /** Defaults to the shared `/form/third-party-manufacturing` endpoint — pass a
   * different server action for a page with its own dedicated form endpoint. */
  submitAction?: (payload: ThirdPartyManufacturingPayload) => Promise<{ success: boolean; error?: string }>;}
