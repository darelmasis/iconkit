import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CanoePersonIcon } from "iconkit/icons/CanoePersonIcon";
import { CapricornIcon } from "iconkit/icons/CapricornIcon";
import { CapsuleIcon } from "iconkit/icons/CapsuleIcon";
import { CapsulesIcon } from "iconkit/icons/CapsulesIcon";
import { CarAltIcon } from "iconkit/icons/CarAltIcon";
import { CarBoltIcon } from "iconkit/icons/CarBoltIcon";
import { CarBuildingIcon } from "iconkit/icons/CarBuildingIcon";
import { CarBumpIcon } from "iconkit/icons/CarBumpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CanoePersonIcon": CanoePersonIcon,
  "CapricornIcon": CapricornIcon,
  "CapsuleIcon": CapsuleIcon,
  "CapsulesIcon": CapsulesIcon,
  "CarAltIcon": CarAltIcon,
  "CarBoltIcon": CarBoltIcon,
  "CarBuildingIcon": CarBuildingIcon,
  "CarBumpIcon": CarBumpIcon,
};
