import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CirclePhoneIcon } from "iconkit/icons/CirclePhoneIcon";
import { CirclePlayIcon } from "iconkit/icons/CirclePlayIcon";
import { CirclePlusIcon } from "iconkit/icons/CirclePlusIcon";
import { CirclePolishZlotyIcon } from "iconkit/icons/CirclePolishZlotyIcon";
import { CircleQIcon } from "iconkit/icons/CircleQIcon";
import { CircleQuarterIcon } from "iconkit/icons/CircleQuarterIcon";
import { CircleQuarterStrokeIcon } from "iconkit/icons/CircleQuarterStrokeIcon";
import { CircleQuartersIcon } from "iconkit/icons/CircleQuartersIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CirclePhoneIcon": CirclePhoneIcon,
  "CirclePlayIcon": CirclePlayIcon,
  "CirclePlusIcon": CirclePlusIcon,
  "CirclePolishZlotyIcon": CirclePolishZlotyIcon,
  "CircleQIcon": CircleQIcon,
  "CircleQuarterIcon": CircleQuarterIcon,
  "CircleQuarterStrokeIcon": CircleQuarterStrokeIcon,
  "CircleQuartersIcon": CircleQuartersIcon,
};
