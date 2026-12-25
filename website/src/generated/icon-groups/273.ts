import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HighlighterLineIcon } from "iconkit/icons/HighlighterLineIcon";
import { HikingIcon } from "iconkit/icons/HikingIcon";
import { HillAvalancheIcon } from "iconkit/icons/HillAvalancheIcon";
import { HillRockslideIcon } from "iconkit/icons/HillRockslideIcon";
import { HippoIcon } from "iconkit/icons/HippoIcon";
import { HipsIcon } from "iconkit/icons/HipsIcon";
import { HireAHelperIcon } from "iconkit/icons/HireAHelperIcon";
import { HiveIcon } from "iconkit/icons/HiveIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HighlighterLineIcon": HighlighterLineIcon,
  "HikingIcon": HikingIcon,
  "HillAvalancheIcon": HillAvalancheIcon,
  "HillRockslideIcon": HillRockslideIcon,
  "HippoIcon": HippoIcon,
  "HipsIcon": HipsIcon,
  "HireAHelperIcon": HireAHelperIcon,
  "HiveIcon": HiveIcon,
};
