import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SuitcaseRollingIcon } from "iconkit/icons/SuitcaseRollingIcon";
import { SunAltIcon } from "iconkit/icons/SunAltIcon";
import { SunCloudIcon } from "iconkit/icons/SunCloudIcon";
import { SunDustIcon } from "iconkit/icons/SunDustIcon";
import { SunHazeIcon } from "iconkit/icons/SunHazeIcon";
import { SunIcon } from "iconkit/icons/SunIcon";
import { SunPlantWiltIcon } from "iconkit/icons/SunPlantWiltIcon";
import { SunglassesIcon } from "iconkit/icons/SunglassesIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SuitcaseRollingIcon": SuitcaseRollingIcon,
  "SunAltIcon": SunAltIcon,
  "SunCloudIcon": SunCloudIcon,
  "SunDustIcon": SunDustIcon,
  "SunHazeIcon": SunHazeIcon,
  "SunIcon": SunIcon,
  "SunPlantWiltIcon": SunPlantWiltIcon,
  "SunglassesIcon": SunglassesIcon,
};
