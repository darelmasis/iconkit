import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MosquitoIcon } from "iconkit/icons/MosquitoIcon";
import { MosquitoNetIcon } from "iconkit/icons/MosquitoNetIcon";
import { MotorcycleIcon } from "iconkit/icons/MotorcycleIcon";
import { MoundIcon } from "iconkit/icons/MoundIcon";
import { MountainCityIcon } from "iconkit/icons/MountainCityIcon";
import { MountainIcon } from "iconkit/icons/MountainIcon";
import { MountainSunIcon } from "iconkit/icons/MountainSunIcon";
import { MountainsIcon } from "iconkit/icons/MountainsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MosquitoIcon": MosquitoIcon,
  "MosquitoNetIcon": MosquitoNetIcon,
  "MotorcycleIcon": MotorcycleIcon,
  "MoundIcon": MoundIcon,
  "MountainCityIcon": MountainCityIcon,
  "MountainIcon": MountainIcon,
  "MountainSunIcon": MountainSunIcon,
  "MountainsIcon": MountainsIcon,
};
