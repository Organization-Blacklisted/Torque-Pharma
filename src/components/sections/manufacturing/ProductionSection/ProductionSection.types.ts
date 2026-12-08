export interface ProductionItem {
  image: string;
  title: string;
  description: string;
}

export interface ProductionSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  items: ProductionItem[];
  /** How the desktop accordion switches items — click-to-select (default) or hover, reverting to the first item on mouse-leave. */
  trigger?: "click" | "hover";
  /** Which side the image panel sits on at the desktop (md+) two-column layout. Defaults to "right". */
  imagePosition?: "left" | "right";
  /** Floor for the desktop two-column panel's height, in case the accordion's natural
   * content height is shorter than the design calls for. Unset by default (content-driven height). */
  panelMinHeight?: string;
  className?: string;
}
