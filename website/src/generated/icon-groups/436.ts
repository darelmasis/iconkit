import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SolarSystemIcon } from "iconkit/icons/SolarSystemIcon";
import { SortAscIcon } from "iconkit/icons/SortAscIcon";
import { SortDescIcon } from "iconkit/icons/SortDescIcon";
import { SortIcon } from "iconkit/icons/SortIcon";
import { SoundcloudIcon } from "iconkit/icons/SoundcloudIcon";
import { SourcetreeIcon } from "iconkit/icons/SourcetreeIcon";
import { SpaceAwesomeIcon } from "iconkit/icons/SpaceAwesomeIcon";
import { SpaceStationMoonAltIcon } from "iconkit/icons/SpaceStationMoonAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SolarSystemIcon": SolarSystemIcon,
  "SortAscIcon": SortAscIcon,
  "SortDescIcon": SortDescIcon,
  "SortIcon": SortIcon,
  "SoundcloudIcon": SoundcloudIcon,
  "SourcetreeIcon": SourcetreeIcon,
  "SpaceAwesomeIcon": SpaceAwesomeIcon,
  "SpaceStationMoonAltIcon": SpaceStationMoonAltIcon,
};
