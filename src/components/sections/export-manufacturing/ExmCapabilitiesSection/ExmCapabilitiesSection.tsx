import Image from "next/image";
import Link from "next/link";
import Section from "@/components/layouts/Section";
import Container from "@/components/layouts/Container";
import SectionHeader from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/SplitButton/ArrowIcon";
import type { ExmCapabilitiesSectionProps } from "./ExmCapabilitiesSection.types";

export default function ExmCapabilitiesSection({
  eyebrow,
  title,
  items,
  className = "",
}: ExmCapabilitiesSectionProps) {
  const containerSize = items.length === 3 || items.length === 4 || items.length === 5 ? "wide" : "standard";
  // A lone card is centred at the width one card would take in the 2-column layout,
  // instead of sitting in the left half of an otherwise empty grid.
  const gridColsClass =
    items.length === 1
      ? "sm:mx-auto sm:max-w-[calc(50%-var(--spacing-gutter)/2)]"
      : items.length === 3
        ? "sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>*:last-child]:col-span-2 sm:max-lg:[&>*:last-child]:mx-auto sm:max-lg:[&>*:last-child]:w-[calc(50%-var(--spacing-gutter)/2)]"
        : items.length === 4
          ? "sm:grid-cols-2 lg:grid-cols-4"
          : items.length === 5
            ? // 3 cards on the first row, 2 centred below (6-col grid, every card spans 2).
              // On tablet it is 2 columns with the lone last card centred.
              "sm:grid-cols-2 lg:grid-cols-6 lg:[&>*]:col-span-2 lg:[&>*:nth-child(4)]:col-start-2 sm:max-lg:[&>*:last-child]:col-span-2 sm:max-lg:[&>*:last-child]:mx-auto sm:max-lg:[&>*:last-child]:w-[calc(50%-var(--spacing-gutter)/2)]"
            : "sm:grid-cols-2";
  const imageAspectClass =
    items.length === 3 || items.length === 5
      ? "aspect-[544/330]"
      : items.length === 4
        ? "aspect-[402/330]"
        : "aspect-[650/330]";

  return (
    <Section className={className}>
      <Container size={containerSize}>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          titleHtml
          align="center"
          className="mx-auto mb-[var(--spacing-section-inner)] max-w-[1600px]"
        />
        <div className={`grid grid-cols-1 gap-[var(--spacing-gutter)] ${gridColsClass}`}>
          {items.map((item, i) => (
            <div key={`${item.title}-${i}`} className="flex flex-col overflow-hidden rounded-lg bg-white">
              <div className={`relative w-full ${imageAspectClass}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-[clamp(20px,calc(0.9vw+15px),32px)]">
                <p className="text-h5 font-medium text-primary">{item.title}</p>
                <p className="mt-4 text-body text-primary/60">{item.description}</p>
                {item.button && (
                  <Link
                    href={item.button.href}
                    className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-body-sm font-medium uppercase text-mint"
                  >
                    {item.button.label}
                    <ArrowIcon className="h-4 w-4 text-mint" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
