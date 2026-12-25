import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HamsaIcon } from "iconkit/icons/HamsaIcon";
import { HandBackFistIcon } from "iconkit/icons/HandBackFistIcon";
import { HandBackPointDownIcon } from "iconkit/icons/HandBackPointDownIcon";
import { HandBackPointLeftIcon } from "iconkit/icons/HandBackPointLeftIcon";
import { HandBackPointRibbonIcon } from "iconkit/icons/HandBackPointRibbonIcon";
import { HandBackPointRightIcon } from "iconkit/icons/HandBackPointRightIcon";
import { HandBackPointUpIcon } from "iconkit/icons/HandBackPointUpIcon";
import { HandFingersCrossedIcon } from "iconkit/icons/HandFingersCrossedIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HamsaIcon": HamsaIcon,
  "HandBackFistIcon": HandBackFistIcon,
  "HandBackPointDownIcon": HandBackPointDownIcon,
  "HandBackPointLeftIcon": HandBackPointLeftIcon,
  "HandBackPointRibbonIcon": HandBackPointRibbonIcon,
  "HandBackPointRightIcon": HandBackPointRightIcon,
  "HandBackPointUpIcon": HandBackPointUpIcon,
  "HandFingersCrossedIcon": HandFingersCrossedIcon,
};
