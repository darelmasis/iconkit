import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BoxIsometricTapeIcon } from "iconkit/icons/BoxIsometricTapeIcon";
import { BoxMagnifyingGlassIcon } from "iconkit/icons/BoxMagnifyingGlassIcon";
import { BoxOpenIcon } from "iconkit/icons/BoxOpenIcon";
import { BoxTissueIcon } from "iconkit/icons/BoxTissueIcon";
import { BoxUpIcon } from "iconkit/icons/BoxUpIcon";
import { BoxesIcon } from "iconkit/icons/BoxesIcon";
import { BoxesPackingIcon } from "iconkit/icons/BoxesPackingIcon";
import { BoxingGloveIcon } from "iconkit/icons/BoxingGloveIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BoxIsometricTapeIcon": BoxIsometricTapeIcon,
  "BoxMagnifyingGlassIcon": BoxMagnifyingGlassIcon,
  "BoxOpenIcon": BoxOpenIcon,
  "BoxTissueIcon": BoxTissueIcon,
  "BoxUpIcon": BoxUpIcon,
  "BoxesIcon": BoxesIcon,
  "BoxesPackingIcon": BoxesPackingIcon,
  "BoxingGloveIcon": BoxingGloveIcon,
};
