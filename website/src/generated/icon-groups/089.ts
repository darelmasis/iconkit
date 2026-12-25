import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CarBurstIcon } from "iconkit/icons/CarBurstIcon";
import { CarBusIcon } from "iconkit/icons/CarBusIcon";
import { CarCircleBoltIcon } from "iconkit/icons/CarCircleBoltIcon";
import { CarGarageIcon } from "iconkit/icons/CarGarageIcon";
import { CarKeyIcon } from "iconkit/icons/CarKeyIcon";
import { CarMechanicIcon } from "iconkit/icons/CarMechanicIcon";
import { CarMirrorsIcon } from "iconkit/icons/CarMirrorsIcon";
import { CarOnIcon } from "iconkit/icons/CarOnIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CarBurstIcon": CarBurstIcon,
  "CarBusIcon": CarBusIcon,
  "CarCircleBoltIcon": CarCircleBoltIcon,
  "CarGarageIcon": CarGarageIcon,
  "CarKeyIcon": CarKeyIcon,
  "CarMechanicIcon": CarMechanicIcon,
  "CarMirrorsIcon": CarMirrorsIcon,
  "CarOnIcon": CarOnIcon,
};
