import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GavelIcon } from "iconkit/icons/GavelIcon";
import { GbpIcon } from "iconkit/icons/GbpIcon";
import { GearApiIcon } from "iconkit/icons/GearApiIcon";
import { GearCodeIcon } from "iconkit/icons/GearCodeIcon";
import { GearComplexApiIcon } from "iconkit/icons/GearComplexApiIcon";
import { GearComplexCodeIcon } from "iconkit/icons/GearComplexCodeIcon";
import { GearComplexIcon } from "iconkit/icons/GearComplexIcon";
import { GemIcon } from "iconkit/icons/GemIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GavelIcon": GavelIcon,
  "GbpIcon": GbpIcon,
  "GearApiIcon": GearApiIcon,
  "GearCodeIcon": GearCodeIcon,
  "GearComplexApiIcon": GearComplexApiIcon,
  "GearComplexCodeIcon": GearComplexCodeIcon,
  "GearComplexIcon": GearComplexIcon,
  "GemIcon": GemIcon,
};
