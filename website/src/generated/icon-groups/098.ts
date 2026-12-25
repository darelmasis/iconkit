import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CcJcbIcon } from "iconkit/icons/CcJcbIcon";
import { CcMastercardIcon } from "iconkit/icons/CcMastercardIcon";
import { CcPaypalIcon } from "iconkit/icons/CcPaypalIcon";
import { CcStripeIcon } from "iconkit/icons/CcStripeIcon";
import { CcVisaIcon } from "iconkit/icons/CcVisaIcon";
import { CediSignIcon } from "iconkit/icons/CediSignIcon";
import { CentSignIcon } from "iconkit/icons/CentSignIcon";
import { CentercodeIcon } from "iconkit/icons/CentercodeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CcJcbIcon": CcJcbIcon,
  "CcMastercardIcon": CcMastercardIcon,
  "CcPaypalIcon": CcPaypalIcon,
  "CcStripeIcon": CcStripeIcon,
  "CcVisaIcon": CcVisaIcon,
  "CediSignIcon": CediSignIcon,
  "CentSignIcon": CentSignIcon,
  "CentercodeIcon": CentercodeIcon,
};
