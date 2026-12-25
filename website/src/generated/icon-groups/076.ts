import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BuildingUnIcon } from "iconkit/icons/BuildingUnIcon";
import { BuildingUserIcon } from "iconkit/icons/BuildingUserIcon";
import { BuildingWheatIcon } from "iconkit/icons/BuildingWheatIcon";
import { BuildingsIcon } from "iconkit/icons/BuildingsIcon";
import { BulldozerIcon } from "iconkit/icons/BulldozerIcon";
import { BullhornIcon } from "iconkit/icons/BullhornIcon";
import { BullseyeArrowIcon } from "iconkit/icons/BullseyeArrowIcon";
import { BullseyeIcon } from "iconkit/icons/BullseyeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BuildingUnIcon": BuildingUnIcon,
  "BuildingUserIcon": BuildingUserIcon,
  "BuildingWheatIcon": BuildingWheatIcon,
  "BuildingsIcon": BuildingsIcon,
  "BulldozerIcon": BulldozerIcon,
  "BullhornIcon": BullhornIcon,
  "BullseyeArrowIcon": BullseyeArrowIcon,
  "BullseyeIcon": BullseyeIcon,
};
