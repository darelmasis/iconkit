import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DialMedLowIcon } from "iconkit/icons/DialMedLowIcon";
import { DialMinIcon } from "iconkit/icons/DialMinIcon";
import { DialOffIcon } from "iconkit/icons/DialOffIcon";
import { DialpadIcon } from "iconkit/icons/DialpadIcon";
import { DiamondExclamationIcon } from "iconkit/icons/DiamondExclamationIcon";
import { DiamondHalfIcon } from "iconkit/icons/DiamondHalfIcon";
import { DiamondHalfStrokeIcon } from "iconkit/icons/DiamondHalfStrokeIcon";
import { DiamondIcon } from "iconkit/icons/DiamondIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DialMedLowIcon": DialMedLowIcon,
  "DialMinIcon": DialMinIcon,
  "DialOffIcon": DialOffIcon,
  "DialpadIcon": DialpadIcon,
  "DiamondExclamationIcon": DiamondExclamationIcon,
  "DiamondHalfIcon": DiamondHalfIcon,
  "DiamondHalfStrokeIcon": DiamondHalfStrokeIcon,
  "DiamondIcon": DiamondIcon,
};
