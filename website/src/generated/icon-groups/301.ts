import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { LampDeskIcon } from "iconkit/icons/LampDeskIcon";
import { LampFloorIcon } from "iconkit/icons/LampFloorIcon";
import { LampIcon } from "iconkit/icons/LampIcon";
import { LampStreetIcon } from "iconkit/icons/LampStreetIcon";
import { LandMineOnIcon } from "iconkit/icons/LandMineOnIcon";
import { LandmarkAltIcon } from "iconkit/icons/LandmarkAltIcon";
import { LandmarkFlagIcon } from "iconkit/icons/LandmarkFlagIcon";
import { LandmarkIcon } from "iconkit/icons/LandmarkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "LampDeskIcon": LampDeskIcon,
  "LampFloorIcon": LampFloorIcon,
  "LampIcon": LampIcon,
  "LampStreetIcon": LampStreetIcon,
  "LandMineOnIcon": LandMineOnIcon,
  "LandmarkAltIcon": LandmarkAltIcon,
  "LandmarkFlagIcon": LandmarkFlagIcon,
  "LandmarkIcon": LandmarkIcon,
};
