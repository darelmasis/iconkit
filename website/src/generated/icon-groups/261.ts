import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HandLoveIcon } from "iconkit/icons/HandLoveIcon";
import { HandMiddleFingerIcon } from "iconkit/icons/HandMiddleFingerIcon";
import { HandPeaceIcon } from "iconkit/icons/HandPeaceIcon";
import { HandPointDownIcon } from "iconkit/icons/HandPointDownIcon";
import { HandPointLeftIcon } from "iconkit/icons/HandPointLeftIcon";
import { HandPointRibbonIcon } from "iconkit/icons/HandPointRibbonIcon";
import { HandPointRightIcon } from "iconkit/icons/HandPointRightIcon";
import { HandPointUpIcon } from "iconkit/icons/HandPointUpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HandLoveIcon": HandLoveIcon,
  "HandMiddleFingerIcon": HandMiddleFingerIcon,
  "HandPeaceIcon": HandPeaceIcon,
  "HandPointDownIcon": HandPointDownIcon,
  "HandPointLeftIcon": HandPointLeftIcon,
  "HandPointRibbonIcon": HandPointRibbonIcon,
  "HandPointRightIcon": HandPointRightIcon,
  "HandPointUpIcon": HandPointUpIcon,
};
