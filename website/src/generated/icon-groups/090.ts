import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CarPeopleIcon } from "iconkit/icons/CarPeopleIcon";
import { CarSideBoltIcon } from "iconkit/icons/CarSideBoltIcon";
import { CarSideIcon } from "iconkit/icons/CarSideIcon";
import { CarSirenIcon } from "iconkit/icons/CarSirenIcon";
import { CarSirenOnIcon } from "iconkit/icons/CarSirenOnIcon";
import { CarTiltIcon } from "iconkit/icons/CarTiltIcon";
import { CarTunnelIcon } from "iconkit/icons/CarTunnelIcon";
import { CarWashIcon } from "iconkit/icons/CarWashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CarPeopleIcon": CarPeopleIcon,
  "CarSideBoltIcon": CarSideBoltIcon,
  "CarSideIcon": CarSideIcon,
  "CarSirenIcon": CarSirenIcon,
  "CarSirenOnIcon": CarSirenOnIcon,
  "CarTiltIcon": CarTiltIcon,
  "CarTunnelIcon": CarTunnelIcon,
  "CarWashIcon": CarWashIcon,
};
