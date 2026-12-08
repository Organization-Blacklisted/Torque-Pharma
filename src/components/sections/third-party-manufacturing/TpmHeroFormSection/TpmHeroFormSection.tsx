import Image from "next/image";
import Section from "@/components/layouts/Section";
import Container from "@/components/layouts/Container";
import SectionHeader from "@/components/ui/SectionHeading";
import { SplitButton } from "@/components/ui/SplitButton";
import ThirdPartyManufacturingForm from "./ThirdPartyManufacturingForm";
import ScrollToFormButton from "./ScrollToFormButton";
import type { TpmHeroFormSectionProps } from "./TpmHeroFormSection.types";

export default function TpmHeroFormSection({ hero, form, pageName, pageUrl, submitAction }: TpmHeroFormSectionProps) {
  return (
    <Section
      spacing="none"
      className="relative -mt-[92px] flex min-h-screen items-center overflow-hidden lg:-mt-[96px]"
    >
      {hero.image && (
        <div className="absolute inset-0 -z-10">
          <Image src={hero.image} alt="" fill className="object-cover" priority />
        </div>
      )}

      <Container
        size="wide"
        className="pt-[calc(92px+var(--spacing-page-top))] pb-[var(--spacing-section-inner)] lg:pt-[96px] lg:pb-0"
      >
        <div className="grid min-w-0 items-start lg:items-center gap-[clamp(24px,_8vw,_160px)] lg:grid-cols-[1fr_1fr]">
          <div className="min-w-0">
            <SectionHeader eyebrow={hero.eyebrow} title={hero.title} as="h1" size="h1" />
            <p className="mt-5 text-body leading-6 text-secondary">{hero.description}</p>
            {(hero.button || hero.secondaryButton) && (
              <div className="mt-8 flex flex-wrap gap-4">
                {hero.button && (
                  hero.button.href === "#tpm-enquiry-form" ? (
                    <ScrollToFormButton>{hero.button.label}</ScrollToFormButton>
                  ) : (
                    <SplitButton href={hero.button.href} external={hero.button.external} variant="primary">
                      {hero.button.label}
                    </SplitButton>
                  )
                )}
                {hero.secondaryButton && (
                  <SplitButton href={hero.secondaryButton.href} external={hero.secondaryButton.external} variant="secondary">
                    {hero.secondaryButton.label}
                  </SplitButton>
                )}
              </div>
            )}
          </div>

          {/* Descendant clamps scale the form down smoothly to 360px; every clamp's max is the
              Figma 1920px value (700px card, 32/60px padding, 53px fields, 16px text). Scoped
              here so the modal's use of the same form is unaffected. */}
          <div
            id="tpm-enquiry-form"
            className="min-w-0 scroll-mt-24 rounded-lg bg-dark-blue lg:w-full lg:max-w-[700px] lg:justify-self-end
              px-[clamp(20px,1.68vw,32px)] py-[clamp(24px,calc(6.68vw-67px),60px)]
              [&_h2]:leading-[normal] [&_h2+p]:mt-[11px] [&_h2+p]:text-[clamp(16px,0.945vw,18px)]
              [&_form]:mt-[clamp(14px,1.68vw,32px)] [&_form]:gap-[clamp(10px,0.84vw,16px)] [&_form_.grid]:gap-[clamp(10px,0.84vw,16px)]
              [&_form>div:first-child]:mb-[clamp(0px,0.105vw,2px)]
              [&_input]:min-h-[clamp(52px,2.78vw,53px)] [&_input]:py-[clamp(8px,0.63vw,12px)] [&_input]:text-[16px]
              [&_textarea]:h-[clamp(88px,7.5vw,143px)] [&_textarea]:text-[16px]
              [&_.connect-phone-input]:min-h-[clamp(52px,2.78vw,53px)]
              [&_.PhoneInputInput]:!py-[6px] [&_.PhoneInputInput]:!pl-[6px] [&_.PhoneInputInput]:!text-[16px]
              [&_.PhoneInputCountry]:!gap-[12px] [&_.PhoneInputCountry]:!rounded-tl-[5px] [&_.PhoneInputCountry]:!rounded-bl-[5px] [&_.PhoneInputCountry]:!rounded-tr-none [&_.PhoneInputCountry]:!rounded-br-none [&_.PhoneInputCountry]:after:!w-[16px] [&_.PhoneInputCountry]:after:!h-[12px]
              [&_.PhoneInputCountryIcon]:!size-[30px]
              [&_button]:gap-[6px]
              [&_button>span:first-child]:py-[clamp(8px,0.63vw,12px)] [&_button>span:first-child]:text-[16px] [&_button>span:first-child]:tracking-normal
              [&_button>span:last-child]:min-h-[clamp(52px,2.78vw,53px)] [&_button>span:last-child]:w-[clamp(52px,2.78vw,53px)]"
          >
            <ThirdPartyManufacturingForm
              title={form.title}
              subtitle={form.subtitle}
              pageName={pageName}
              pageUrl={pageUrl}
              submitLabel={form.submitLabel}
              submitAction={submitAction}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
