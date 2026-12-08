import type { Metadata } from "next";
import { getSoapManufacturingPage } from "@/lib/api/soap-manufacturing";
import { submitSoapManufacturingEnquiry } from "@/lib/actions/soap-manufacturing";
import TpmHeroFormSection from "@/components/sections/third-party-manufacturing/TpmHeroFormSection";
import ContentMediaSection from "@/components/sections/shared/ContentMediaSection";
import ExmCapabilitiesSection from "@/components/sections/export-manufacturing/ExmCapabilitiesSection";
import ManufacturingProcessSection from "@/components/sections/manufacturing/ManufacturingProcessSection";
import WhyJoinSection from "@/components/sections/career/WhyJoinSection";
import FeatureGridSection from "@/components/sections/shared/FeatureGridSection";
import ProductionSection from "@/components/sections/manufacturing/ProductionSection";
import ExmQualityChecklistSection from "@/components/sections/export-manufacturing/ExmQualityChecklistSection";
import FaqSection from "@/components/sections/shared/FaqSection";
import CtaSection from "@/components/sections/shared/CtaSection";
import { SplitButton } from "@/components/ui/SplitButton";
import ManufacturingEnquiryProvider, { EnquiryTriggerButton } from "@/components/ui/ManufacturingEnquiryModal";
import Container from "@/components/layouts/Container";
import Section from "@/components/layouts/Section";

const PAGE_NAME = "Soap Manufacturing";
const PAGE_URL = "/soap-manufacturing";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSoapManufacturingPage();
  return {
    title: seo.title ?? "Third-Party Soap Manufacturing in India | Torque Pharma",
    description:
      seo.description ??
      "Explore third-party soap manufacturing in India with Torque Pharma. Discover existing formulations, private label options, and manufacturing support.",
    ...(seo.keywords ? { keywords: seo.keywords } : {}),
    robots: seo.index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function SoapManufacturingPage() {
  const { hero, form, domestic, capabilities, process, formulations, brand, why, facilities, quality, faq, cta } =
    await getSoapManufacturingPage();

  return (
    <ManufacturingEnquiryProvider
      pageName={PAGE_NAME}
      pageUrl={PAGE_URL}
      submitAction={submitSoapManufacturingEnquiry}
    >
      <TpmHeroFormSection
        hero={hero}
        form={form}
        pageName={PAGE_NAME}
        pageUrl={PAGE_URL}
        submitAction={submitSoapManufacturingEnquiry}
      />

      <Section spacing="none" className="mt-[60px] mb-[var(--spacing-section)] lg:mt-[120px]">
        <Container size="wide">
          <ContentMediaSection {...domestic} columnRatio="1:1" columnGap="112px" mediaMinHeight="500px" />
        </Container>
      </Section>

      <ExmCapabilitiesSection {...capabilities} />

      <ManufacturingProcessSection {...process} className="mx-2" />

      <Section>
        <Container size="wide">
          <ContentMediaSection {...formulations} columnRatio="1:1" columnGap="112px" mediaMinHeight="500px" />
        </Container>
      </Section>

      <WhyJoinSection
        {...brand}
        className="mx-2"
        buttonOverride={brand.button && <EnquiryTriggerButton>{brand.button.label}</EnquiryTriggerButton>}
      />

      <Section>
        <Container size="wide">
          <ProductionSection
            eyebrow={facilities.eyebrow}
            title={facilities.title}
            description={facilities.description}
            items={facilities.items}
            imagePosition="left"
            panelMinHeight="clamp(400px, 26.5vw, 504px)"
          />
          {facilities.button && (
            <div className="mt-[var(--spacing-subsection)] flex justify-center">
              <SplitButton href={facilities.button.href} variant="primary">
                {facilities.button.label}
              </SplitButton>
            </div>
          )}
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <FeatureGridSection {...why} align="left" mobileSlider />
        </Container>
      </Section>

      <ExmQualityChecklistSection
        {...quality}
        containerSize="standard"
        descriptionMarginTop="var(--spacing-subsection)"
        columnGap="clamp(2.5rem, 6.7vw, 8.0625rem)"
        cardPadding="clamp(1.5rem, 3.1vw, 3.75rem)"
        cardRadius="lg"
        itemGap="clamp(0.75rem, 1.5vw, 1rem)"
        itemPaddingY="clamp(1rem, 1.5vw, 1.5rem)"
        iconSize={24}
        itemTextSize="body"
        buttonMarginTop="clamp(1.5rem, 4.6vw, 5.5rem)"
        buttonOverride={quality.button && <EnquiryTriggerButton>{quality.button.label}</EnquiryTriggerButton>}
      />

      <FaqSection {...faq} />

      <CtaSection eyebrow={cta.eyebrow} title={cta.title}>
        <EnquiryTriggerButton variant="secondary">{cta.button.label}</EnquiryTriggerButton>
      </CtaSection>
    </ManufacturingEnquiryProvider>
  );
}
