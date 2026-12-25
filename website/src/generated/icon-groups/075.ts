import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BuildingCircleXmarkIcon } from "iconkit/icons/BuildingCircleXmarkIcon";
import { BuildingFlagIcon } from "iconkit/icons/BuildingFlagIcon";
import { BuildingIcon } from "iconkit/icons/BuildingIcon";
import { BuildingLockIcon } from "iconkit/icons/BuildingLockIcon";
import { BuildingMagnifyingGlassIcon } from "iconkit/icons/BuildingMagnifyingGlassIcon";
import { BuildingMemoIcon } from "iconkit/icons/BuildingMemoIcon";
import { BuildingNgoIcon } from "iconkit/icons/BuildingNgoIcon";
import { BuildingShieldIcon } from "iconkit/icons/BuildingShieldIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BuildingCircleXmarkIcon": BuildingCircleXmarkIcon,
  "BuildingFlagIcon": BuildingFlagIcon,
  "BuildingIcon": BuildingIcon,
  "BuildingLockIcon": BuildingLockIcon,
  "BuildingMagnifyingGlassIcon": BuildingMagnifyingGlassIcon,
  "BuildingMemoIcon": BuildingMemoIcon,
  "BuildingNgoIcon": BuildingNgoIcon,
  "BuildingShieldIcon": BuildingShieldIcon,
};
