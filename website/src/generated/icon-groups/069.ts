import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BracketsIcon } from "iconkit/icons/BracketsIcon";
import { BracketsRoundIcon } from "iconkit/icons/BracketsRoundIcon";
import { BrailleIcon } from "iconkit/icons/BrailleIcon";
import { BrainArrowCurvedRightIcon } from "iconkit/icons/BrainArrowCurvedRightIcon";
import { BrainCircuitIcon } from "iconkit/icons/BrainCircuitIcon";
import { BrainIcon } from "iconkit/icons/BrainIcon";
import { BrakeWarningIcon } from "iconkit/icons/BrakeWarningIcon";
import { BraveIcon } from "iconkit/icons/BraveIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BracketsIcon": BracketsIcon,
  "BracketsRoundIcon": BracketsRoundIcon,
  "BrailleIcon": BrailleIcon,
  "BrainArrowCurvedRightIcon": BrainArrowCurvedRightIcon,
  "BrainCircuitIcon": BrainCircuitIcon,
  "BrainIcon": BrainIcon,
  "BrakeWarningIcon": BrakeWarningIcon,
  "BraveIcon": BraveIcon,
};
