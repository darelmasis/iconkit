import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HandHoldingMagicIcon } from "iconkit/icons/HandHoldingMagicIcon";
import { HandHoldingMedicalIcon } from "iconkit/icons/HandHoldingMedicalIcon";
import { HandHoldingSeedlingIcon } from "iconkit/icons/HandHoldingSeedlingIcon";
import { HandHoldingSkullIcon } from "iconkit/icons/HandHoldingSkullIcon";
import { HandHoldingStarIcon } from "iconkit/icons/HandHoldingStarIcon";
import { HandHornsIcon } from "iconkit/icons/HandHornsIcon";
import { HandIcon } from "iconkit/icons/HandIcon";
import { HandLizardIcon } from "iconkit/icons/HandLizardIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HandHoldingMagicIcon": HandHoldingMagicIcon,
  "HandHoldingMedicalIcon": HandHoldingMedicalIcon,
  "HandHoldingSeedlingIcon": HandHoldingSeedlingIcon,
  "HandHoldingSkullIcon": HandHoldingSkullIcon,
  "HandHoldingStarIcon": HandHoldingStarIcon,
  "HandHornsIcon": HandHornsIcon,
  "HandIcon": HandIcon,
  "HandLizardIcon": HandLizardIcon,
};
