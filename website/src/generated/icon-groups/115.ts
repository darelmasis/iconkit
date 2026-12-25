import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleDashedIcon } from "iconkit/icons/CircleDashedIcon";
import { CircleDivideIcon } from "iconkit/icons/CircleDivideIcon";
import { CircleDollarIcon } from "iconkit/icons/CircleDollarIcon";
import { CircleDollarToSlotIcon } from "iconkit/icons/CircleDollarToSlotIcon";
import { CircleDongIcon } from "iconkit/icons/CircleDongIcon";
import { CircleDotIcon } from "iconkit/icons/CircleDotIcon";
import { CircleDownLeftIcon } from "iconkit/icons/CircleDownLeftIcon";
import { CircleDownRightIcon } from "iconkit/icons/CircleDownRightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleDashedIcon": CircleDashedIcon,
  "CircleDivideIcon": CircleDivideIcon,
  "CircleDollarIcon": CircleDollarIcon,
  "CircleDollarToSlotIcon": CircleDollarToSlotIcon,
  "CircleDongIcon": CircleDongIcon,
  "CircleDotIcon": CircleDotIcon,
  "CircleDownLeftIcon": CircleDownLeftIcon,
  "CircleDownRightIcon": CircleDownRightIcon,
};
