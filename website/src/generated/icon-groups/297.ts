import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { KeyIcon } from "iconkit/icons/KeyIcon";
import { KeySkeletonIcon } from "iconkit/icons/KeySkeletonIcon";
import { KeySkeletonLeftRightIcon } from "iconkit/icons/KeySkeletonLeftRightIcon";
import { KeybaseIcon } from "iconkit/icons/KeybaseIcon";
import { KeyboardBrightnessIcon } from "iconkit/icons/KeyboardBrightnessIcon";
import { KeyboardBrightnessLowIcon } from "iconkit/icons/KeyboardBrightnessLowIcon";
import { KeyboardDownIcon } from "iconkit/icons/KeyboardDownIcon";
import { KeyboardIcon } from "iconkit/icons/KeyboardIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "KeyIcon": KeyIcon,
  "KeySkeletonIcon": KeySkeletonIcon,
  "KeySkeletonLeftRightIcon": KeySkeletonLeftRightIcon,
  "KeybaseIcon": KeybaseIcon,
  "KeyboardBrightnessIcon": KeyboardBrightnessIcon,
  "KeyboardBrightnessLowIcon": KeyboardBrightnessLowIcon,
  "KeyboardDownIcon": KeyboardDownIcon,
  "KeyboardIcon": KeyboardIcon,
};
