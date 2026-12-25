import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HouseMedicalFlagIcon } from "iconkit/icons/HouseMedicalFlagIcon";
import { HouseMedicalIcon } from "iconkit/icons/HouseMedicalIcon";
import { HouseNightIcon } from "iconkit/icons/HouseNightIcon";
import { HousePersonArriveIcon } from "iconkit/icons/HousePersonArriveIcon";
import { HouseSignalIcon } from "iconkit/icons/HouseSignalIcon";
import { HouseTreeIcon } from "iconkit/icons/HouseTreeIcon";
import { HouseTsunamiIcon } from "iconkit/icons/HouseTsunamiIcon";
import { HouseTurretIcon } from "iconkit/icons/HouseTurretIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HouseMedicalFlagIcon": HouseMedicalFlagIcon,
  "HouseMedicalIcon": HouseMedicalIcon,
  "HouseNightIcon": HouseNightIcon,
  "HousePersonArriveIcon": HousePersonArriveIcon,
  "HouseSignalIcon": HouseSignalIcon,
  "HouseTreeIcon": HouseTreeIcon,
  "HouseTsunamiIcon": HouseTsunamiIcon,
  "HouseTurretIcon": HouseTurretIcon,
};
