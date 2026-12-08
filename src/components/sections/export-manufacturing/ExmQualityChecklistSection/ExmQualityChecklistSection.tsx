import Section from "@/components/layouts/Section";
import Container from "@/components/layouts/Container";
import SectionHeader from "@/components/ui/SectionHeading";
import { SplitButton } from "@/components/ui/SplitButton";
import type { ExmQualityChecklistSectionProps } from "./ExmQualityChecklistSection.types";

function CheckIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21.8026 9.99999C22.2593 12.2413 21.9338 14.5714 20.8804 16.6018C19.827 18.6322 18.1095 20.24 16.0141 21.1573C13.9187 22.0746 11.5722 22.2458 9.36586 21.6424C7.15954 21.0389 5.22676 19.6974 3.88984 17.8414C2.55293 15.9854 1.89269 13.7272 2.01923 11.4434C2.14577 9.15952 3.05144 6.98808 4.58522 5.29116C6.11899 3.59424 8.18815 2.47442 10.4476 2.11844C12.7071 1.76247 15.0203 2.19185 17.0016 3.33499"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#5BC4A0"
      />
      <path d="M9 11L12 14L22 4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#5BC4A0" />
    </svg>
  );
}

export default function ExmQualityChecklistSection({
  eyebrow,
  title,
  description,
  note,
  items,
  button,
  buttonOverride,
  buttonMarginTop = "24px",
  descriptionMarginTop,
  columnGap = "var(--spacing-section-inner)",
  cardPadding = "var(--spacing-card)",
  cardRadius = "2xl",
  itemGap = "0.75rem",
  itemPaddingY = "1rem",
  iconSize = 20,
  itemTextSize = "h5",
  containerSize = "content",
  className = "",
}: ExmQualityChecklistSectionProps) {
  return (
    <Section className={className}>
      <Container size={containerSize}>
        <div className="grid items-start lg:grid-cols-2" style={{ gap: columnGap }}>
          <div>
            <SectionHeader eyebrow={eyebrow} title={title} />
            {description && (
              <p
                className="text-body leading-6 text-secondary"
                style={{ marginTop: descriptionMarginTop ?? "20px" }}
              >
                {description}
              </p>
            )}
            {note && (
              <p className="mt-6 border-l-2 border-primary/60 pl-4 text-body-sm italic text-secondary/70">
                {note}
              </p>
            )}
            {(buttonOverride || button) && (
              <div style={{ marginTop: buttonMarginTop }}>
                {buttonOverride ?? (
                  <SplitButton href={button!.href} variant="primary">
                    {button!.label}
                  </SplitButton>
                )}
              </div>
            )}
          </div>

          <div className={`${cardRadius === "lg" ? "rounded-lg" : "rounded-2xl"} bg-white/60`} style={{ padding: cardPadding }}>
            <ul className="divide-y divide-secondary/20">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start"
                  style={{
                    gap: itemGap,
                    paddingTop: i === 0 ? 0 : itemPaddingY,
                    paddingBottom: i === items.length - 1 ? 0 : itemPaddingY,
                  }}
                >
                  <span className="mt-0.5 shrink-0">
                    <CheckIcon size={iconSize} />
                  </span>
                  <span className={`${itemTextSize === "body" ? "text-body" : "text-h5"} text-secondary`}>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
