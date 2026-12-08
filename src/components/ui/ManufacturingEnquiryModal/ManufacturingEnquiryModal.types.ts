import type { ReactNode } from "react";
import type { SplitButtonVariant } from "@/components/ui/SplitButton/variants";
import type { ThirdPartyManufacturingPayload } from "@/lib/actions/third-party-manufacturing";

export interface ManufacturingEnquiryProviderProps {
  pageName: string;
  pageUrl: string;
  /** Defaults to the shared `/form/third-party-manufacturing` endpoint — pass a
   * different server action for a page with its own dedicated form endpoint. */
  submitAction?: (payload: ThirdPartyManufacturingPayload) => Promise<{ success: boolean; error?: string }>;
  children: ReactNode;
}

export interface EnquiryTriggerButtonProps {
  children: ReactNode;
  variant?: SplitButtonVariant;
  className?: string;
}
