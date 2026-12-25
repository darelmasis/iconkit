import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HatWinterIcon } from "iconkit/icons/HatWinterIcon";
import { HatWitchIcon } from "iconkit/icons/HatWitchIcon";
import { HatWizardIcon } from "iconkit/icons/HatWizardIcon";
import { HeadSideBrainIcon } from "iconkit/icons/HeadSideBrainIcon";
import { HeadSideCircuitIcon } from "iconkit/icons/HeadSideCircuitIcon";
import { HeadSideCoughIcon } from "iconkit/icons/HeadSideCoughIcon";
import { HeadSideCoughSlashIcon } from "iconkit/icons/HeadSideCoughSlashIcon";
import { HeadSideGearIcon } from "iconkit/icons/HeadSideGearIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HatWinterIcon": HatWinterIcon,
  "HatWitchIcon": HatWitchIcon,
  "HatWizardIcon": HatWizardIcon,
  "HeadSideBrainIcon": HeadSideBrainIcon,
  "HeadSideCircuitIcon": HeadSideCircuitIcon,
  "HeadSideCoughIcon": HeadSideCoughIcon,
  "HeadSideCoughSlashIcon": HeadSideCoughSlashIcon,
  "HeadSideGearIcon": HeadSideGearIcon,
};
