import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CancerIcon } from "iconkit/icons/CancerIcon";
import { CandleHolderIcon } from "iconkit/icons/CandleHolderIcon";
import { CandyBarIcon } from "iconkit/icons/CandyBarIcon";
import { CandyCaneIcon } from "iconkit/icons/CandyCaneIcon";
import { CandyCornIcon } from "iconkit/icons/CandyCornIcon";
import { CandyIcon } from "iconkit/icons/CandyIcon";
import { CannabisIcon } from "iconkit/icons/CannabisIcon";
import { CannonIcon } from "iconkit/icons/CannonIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CancerIcon": CancerIcon,
  "CandleHolderIcon": CandleHolderIcon,
  "CandyBarIcon": CandyBarIcon,
  "CandyCaneIcon": CandyCaneIcon,
  "CandyCornIcon": CandyCornIcon,
  "CandyIcon": CandyIcon,
  "CannabisIcon": CannabisIcon,
  "CannonIcon": CannonIcon,
};
