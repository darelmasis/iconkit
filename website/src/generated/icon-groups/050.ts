import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BicepIcon } from "iconkit/icons/BicepIcon";
import { BicycleIcon } from "iconkit/icons/BicycleIcon";
import { BikingIcon } from "iconkit/icons/BikingIcon";
import { BikingMountainIcon } from "iconkit/icons/BikingMountainIcon";
import { BilibiliIcon } from "iconkit/icons/BilibiliIcon";
import { BillboardIcon } from "iconkit/icons/BillboardIcon";
import { BimobjectIcon } from "iconkit/icons/BimobjectIcon";
import { BinBottlesIcon } from "iconkit/icons/BinBottlesIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BicepIcon": BicepIcon,
  "BicycleIcon": BicycleIcon,
  "BikingIcon": BikingIcon,
  "BikingMountainIcon": BikingMountainIcon,
  "BilibiliIcon": BilibiliIcon,
  "BillboardIcon": BillboardIcon,
  "BimobjectIcon": BimobjectIcon,
  "BinBottlesIcon": BinBottlesIcon,
};
