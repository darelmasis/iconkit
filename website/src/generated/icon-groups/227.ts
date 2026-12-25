import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FirstOrderAltIcon } from "iconkit/icons/FirstOrderAltIcon";
import { FirstOrderIcon } from "iconkit/icons/FirstOrderIcon";
import { FirstdraftIcon } from "iconkit/icons/FirstdraftIcon";
import { FishBonesIcon } from "iconkit/icons/FishBonesIcon";
import { FishCookedIcon } from "iconkit/icons/FishCookedIcon";
import { FishFinsIcon } from "iconkit/icons/FishFinsIcon";
import { FishIcon } from "iconkit/icons/FishIcon";
import { FishingRodIcon } from "iconkit/icons/FishingRodIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FirstOrderAltIcon": FirstOrderAltIcon,
  "FirstOrderIcon": FirstOrderIcon,
  "FirstdraftIcon": FirstdraftIcon,
  "FishBonesIcon": FishBonesIcon,
  "FishCookedIcon": FishCookedIcon,
  "FishFinsIcon": FishFinsIcon,
  "FishIcon": FishIcon,
  "FishingRodIcon": FishingRodIcon,
};
