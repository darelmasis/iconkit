import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BoxCheckIcon } from "iconkit/icons/BoxCheckIcon";
import { BoxCircleCheckIcon } from "iconkit/icons/BoxCircleCheckIcon";
import { BoxDollarIcon } from "iconkit/icons/BoxDollarIcon";
import { BoxFragileIcon } from "iconkit/icons/BoxFragileIcon";
import { BoxFullIcon } from "iconkit/icons/BoxFullIcon";
import { BoxHeartIcon } from "iconkit/icons/BoxHeartIcon";
import { BoxIcon } from "iconkit/icons/BoxIcon";
import { BoxIsometricIcon } from "iconkit/icons/BoxIsometricIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BoxCheckIcon": BoxCheckIcon,
  "BoxCircleCheckIcon": BoxCircleCheckIcon,
  "BoxDollarIcon": BoxDollarIcon,
  "BoxFragileIcon": BoxFragileIcon,
  "BoxFullIcon": BoxFullIcon,
  "BoxHeartIcon": BoxHeartIcon,
  "BoxIcon": BoxIcon,
  "BoxIsometricIcon": BoxIsometricIcon,
};
