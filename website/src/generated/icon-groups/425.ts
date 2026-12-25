import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ShrimpIcon } from "iconkit/icons/ShrimpIcon";
import { ShuttersIcon } from "iconkit/icons/ShuttersIcon";
import { ShuttleSpaceIcon } from "iconkit/icons/ShuttleSpaceIcon";
import { ShuttleSpaceVerticalIcon } from "iconkit/icons/ShuttleSpaceVerticalIcon";
import { ShuttleVanIcon } from "iconkit/icons/ShuttleVanIcon";
import { ShuttlecockIcon } from "iconkit/icons/ShuttlecockIcon";
import { SickleIcon } from "iconkit/icons/SickleIcon";
import { SidebarFlipIcon } from "iconkit/icons/SidebarFlipIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ShrimpIcon": ShrimpIcon,
  "ShuttersIcon": ShuttersIcon,
  "ShuttleSpaceIcon": ShuttleSpaceIcon,
  "ShuttleSpaceVerticalIcon": ShuttleSpaceVerticalIcon,
  "ShuttleVanIcon": ShuttleVanIcon,
  "ShuttlecockIcon": ShuttlecockIcon,
  "SickleIcon": SickleIcon,
  "SidebarFlipIcon": SidebarFlipIcon,
};
