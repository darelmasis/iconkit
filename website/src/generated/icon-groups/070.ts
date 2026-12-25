import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BraveReverseIcon } from "iconkit/icons/BraveReverseIcon";
import { BrazilianRealSignIcon } from "iconkit/icons/BrazilianRealSignIcon";
import { BreadLoafIcon } from "iconkit/icons/BreadLoafIcon";
import { BreadSliceButterIcon } from "iconkit/icons/BreadSliceButterIcon";
import { BreadSliceIcon } from "iconkit/icons/BreadSliceIcon";
import { BridgeCircleCheckIcon } from "iconkit/icons/BridgeCircleCheckIcon";
import { BridgeCircleExclamationIcon } from "iconkit/icons/BridgeCircleExclamationIcon";
import { BridgeCircleXmarkIcon } from "iconkit/icons/BridgeCircleXmarkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BraveReverseIcon": BraveReverseIcon,
  "BrazilianRealSignIcon": BrazilianRealSignIcon,
  "BreadLoafIcon": BreadLoafIcon,
  "BreadSliceButterIcon": BreadSliceButterIcon,
  "BreadSliceIcon": BreadSliceIcon,
  "BridgeCircleCheckIcon": BridgeCircleCheckIcon,
  "BridgeCircleExclamationIcon": BridgeCircleExclamationIcon,
  "BridgeCircleXmarkIcon": BridgeCircleXmarkIcon,
};
