import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PotFoodIcon } from "iconkit/icons/PotFoodIcon";
import { PotatoIcon } from "iconkit/icons/PotatoIcon";
import { PowerOffIcon } from "iconkit/icons/PowerOffIcon";
import { PrescriptionBottleAltIcon } from "iconkit/icons/PrescriptionBottleAltIcon";
import { PrescriptionBottleIcon } from "iconkit/icons/PrescriptionBottleIcon";
import { PrescriptionBottlePillIcon } from "iconkit/icons/PrescriptionBottlePillIcon";
import { PrescriptionIcon } from "iconkit/icons/PrescriptionIcon";
import { PresentationIcon } from "iconkit/icons/PresentationIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PotFoodIcon": PotFoodIcon,
  "PotatoIcon": PotatoIcon,
  "PowerOffIcon": PowerOffIcon,
  "PrescriptionBottleAltIcon": PrescriptionBottleAltIcon,
  "PrescriptionBottleIcon": PrescriptionBottleIcon,
  "PrescriptionBottlePillIcon": PrescriptionBottlePillIcon,
  "PrescriptionIcon": PrescriptionIcon,
  "PresentationIcon": PresentationIcon,
};
