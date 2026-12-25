import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DrupalIcon } from "iconkit/icons/DrupalIcon";
import { DryerAltIcon } from "iconkit/icons/DryerAltIcon";
import { DryerIcon } from "iconkit/icons/DryerIcon";
import { DuckIcon } from "iconkit/icons/DuckIcon";
import { DumbbellIcon } from "iconkit/icons/DumbbellIcon";
import { DumpsterFireIcon } from "iconkit/icons/DumpsterFireIcon";
import { DumpsterIcon } from "iconkit/icons/DumpsterIcon";
import { DungeonIcon } from "iconkit/icons/DungeonIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DrupalIcon": DrupalIcon,
  "DryerAltIcon": DryerAltIcon,
  "DryerIcon": DryerIcon,
  "DuckIcon": DuckIcon,
  "DumbbellIcon": DumbbellIcon,
  "DumpsterFireIcon": DumpsterFireIcon,
  "DumpsterIcon": DumpsterIcon,
  "DungeonIcon": DungeonIcon,
};
