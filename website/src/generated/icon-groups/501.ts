import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TruckPlowIcon } from "iconkit/icons/TruckPlowIcon";
import { TruckRampIcon } from "iconkit/icons/TruckRampIcon";
import { TruckSuvIcon } from "iconkit/icons/TruckSuvIcon";
import { TruckTowIcon } from "iconkit/icons/TruckTowIcon";
import { TruckUtensilsIcon } from "iconkit/icons/TruckUtensilsIcon";
import { TrumpetIcon } from "iconkit/icons/TrumpetIcon";
import { TryIcon } from "iconkit/icons/TryIcon";
import { TugrikSignIcon } from "iconkit/icons/TugrikSignIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TruckPlowIcon": TruckPlowIcon,
  "TruckRampIcon": TruckRampIcon,
  "TruckSuvIcon": TruckSuvIcon,
  "TruckTowIcon": TruckTowIcon,
  "TruckUtensilsIcon": TruckUtensilsIcon,
  "TrumpetIcon": TrumpetIcon,
  "TryIcon": TryIcon,
  "TugrikSignIcon": TugrikSignIcon,
};
