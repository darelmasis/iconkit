import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TruckFrontIcon } from "iconkit/icons/TruckFrontIcon";
import { TruckIcon } from "iconkit/icons/TruckIcon";
import { TruckLadderIcon } from "iconkit/icons/TruckLadderIcon";
import { TruckLoadingIcon } from "iconkit/icons/TruckLoadingIcon";
import { TruckMonsterIcon } from "iconkit/icons/TruckMonsterIcon";
import { TruckMovingIcon } from "iconkit/icons/TruckMovingIcon";
import { TruckPickupIcon } from "iconkit/icons/TruckPickupIcon";
import { TruckPlaneIcon } from "iconkit/icons/TruckPlaneIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TruckFrontIcon": TruckFrontIcon,
  "TruckIcon": TruckIcon,
  "TruckLadderIcon": TruckLadderIcon,
  "TruckLoadingIcon": TruckLoadingIcon,
  "TruckMonsterIcon": TruckMonsterIcon,
  "TruckMovingIcon": TruckMovingIcon,
  "TruckPickupIcon": TruckPickupIcon,
  "TruckPlaneIcon": TruckPlaneIcon,
};
