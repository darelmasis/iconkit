import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SandwichIcon } from "iconkit/icons/SandwichIcon";
import { SassIcon } from "iconkit/icons/SassIcon";
import { SatelliteDishIcon } from "iconkit/icons/SatelliteDishIcon";
import { SatelliteIcon } from "iconkit/icons/SatelliteIcon";
import { SausageIcon } from "iconkit/icons/SausageIcon";
import { SaxHotIcon } from "iconkit/icons/SaxHotIcon";
import { SaxophoneIcon } from "iconkit/icons/SaxophoneIcon";
import { ScalewayIcon } from "iconkit/icons/ScalewayIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SandwichIcon": SandwichIcon,
  "SassIcon": SassIcon,
  "SatelliteDishIcon": SatelliteDishIcon,
  "SatelliteIcon": SatelliteIcon,
  "SausageIcon": SausageIcon,
  "SaxHotIcon": SaxHotIcon,
  "SaxophoneIcon": SaxophoneIcon,
  "ScalewayIcon": ScalewayIcon,
};
