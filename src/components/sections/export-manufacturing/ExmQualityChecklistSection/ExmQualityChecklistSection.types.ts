import type { ReactNode } from "react";

export interface ExmQualityChecklistSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
  items: { text: string }[];
  button?: { label: string; href: string };
  /** Renders in place of the CMS-driven `button` when provided. */
  buttonOverride?: ReactNode;
  /** Space above the button. Defaults to "24px". */
  buttonMarginTop?: string;
  /** Space between the heading and the description. Defaults to "20px" (matches SectionHeader's own spacing). */
  descriptionMarginTop?: string;
  /** Gap between the text column and the checklist card. Defaults to "var(--spacing-section-inner)". */
  columnGap?: string;
  /** Checklist card's padding. Defaults to "var(--spacing-card)". */
  cardPadding?: string;
  /** Checklist card's corner radius. Defaults to "2xl". */
  cardRadius?: "lg" | "2xl";
  /** Gap between each item's check icon and its text. Defaults to "0.75rem". */
  itemGap?: string;
  /** Each item's vertical padding (space around the divider line). Defaults to "1rem". */
  itemPaddingY?: string;
  /** Check icon size in pixels. Defaults to 20. */
  iconSize?: number;
  /** Item text size token. Defaults to "h5" (18px fixed). "body" clamps 16px→20px. */
  itemTextSize?: "h5" | "body";
  /** Container width. Defaults to "content" (1328px). */
  containerSize?: "content" | "standard" | "wide";
  className?: string;
}
