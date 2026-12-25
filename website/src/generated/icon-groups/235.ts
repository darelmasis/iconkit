import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FonticonsIcon } from "iconkit/icons/FonticonsIcon";
import { FootWingIcon } from "iconkit/icons/FootWingIcon";
import { FootballHelmetIcon } from "iconkit/icons/FootballHelmetIcon";
import { FootballIcon } from "iconkit/icons/FootballIcon";
import { ForgejoIcon } from "iconkit/icons/ForgejoIcon";
import { ForkIcon } from "iconkit/icons/ForkIcon";
import { ForkKnifeIcon } from "iconkit/icons/ForkKnifeIcon";
import { ForkliftIcon } from "iconkit/icons/ForkliftIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FonticonsIcon": FonticonsIcon,
  "FootWingIcon": FootWingIcon,
  "FootballHelmetIcon": FootballHelmetIcon,
  "FootballIcon": FootballIcon,
  "ForgejoIcon": ForgejoIcon,
  "ForkIcon": ForkIcon,
  "ForkKnifeIcon": ForkKnifeIcon,
  "ForkliftIcon": ForkliftIcon,
};
