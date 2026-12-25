import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PlaneTailIcon } from "iconkit/icons/PlaneTailIcon";
import { PlaneUpIcon } from "iconkit/icons/PlaneUpIcon";
import { PlaneUpSlashIcon } from "iconkit/icons/PlaneUpSlashIcon";
import { PlanetMoonIcon } from "iconkit/icons/PlanetMoonIcon";
import { PlanetRingedIcon } from "iconkit/icons/PlanetRingedIcon";
import { PlantWiltIcon } from "iconkit/icons/PlantWiltIcon";
import { PlateUtensilsIcon } from "iconkit/icons/PlateUtensilsIcon";
import { PlateWheatIcon } from "iconkit/icons/PlateWheatIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PlaneTailIcon": PlaneTailIcon,
  "PlaneUpIcon": PlaneUpIcon,
  "PlaneUpSlashIcon": PlaneUpSlashIcon,
  "PlanetMoonIcon": PlanetMoonIcon,
  "PlanetRingedIcon": PlanetRingedIcon,
  "PlantWiltIcon": PlantWiltIcon,
  "PlateUtensilsIcon": PlateUtensilsIcon,
  "PlateWheatIcon": PlateWheatIcon,
};
