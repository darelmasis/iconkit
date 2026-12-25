import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CIcon } from "iconkit/icons/CIcon";
import { CabIcon } from "iconkit/icons/CabIcon";
import { CabinIcon } from "iconkit/icons/CabinIcon";
import { CabinetFilingIcon } from "iconkit/icons/CabinetFilingIcon";
import { CableCarIcon } from "iconkit/icons/CableCarIcon";
import { CactusIcon } from "iconkit/icons/CactusIcon";
import { CaduceusIcon } from "iconkit/icons/CaduceusIcon";
import { CakeSliceIcon } from "iconkit/icons/CakeSliceIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CIcon": CIcon,
  "CabIcon": CabIcon,
  "CabinIcon": CabinIcon,
  "CabinetFilingIcon": CabinetFilingIcon,
  "CableCarIcon": CableCarIcon,
  "CactusIcon": CactusIcon,
  "CaduceusIcon": CaduceusIcon,
  "CakeSliceIcon": CakeSliceIcon,
};
