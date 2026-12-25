import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChildReachingIcon } from "iconkit/icons/ChildReachingIcon";
import { ChildrenIcon } from "iconkit/icons/ChildrenIcon";
import { ChimneyIcon } from "iconkit/icons/ChimneyIcon";
import { ChopsticksIcon } from "iconkit/icons/ChopsticksIcon";
import { ChromeIcon } from "iconkit/icons/ChromeIcon";
import { ChromecastIcon } from "iconkit/icons/ChromecastIcon";
import { ChurchIcon } from "iconkit/icons/ChurchIcon";
import { Circle0Icon } from "iconkit/icons/Circle0Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChildReachingIcon": ChildReachingIcon,
  "ChildrenIcon": ChildrenIcon,
  "ChimneyIcon": ChimneyIcon,
  "ChopsticksIcon": ChopsticksIcon,
  "ChromeIcon": ChromeIcon,
  "ChromecastIcon": ChromecastIcon,
  "ChurchIcon": ChurchIcon,
  "Circle0Icon": Circle0Icon,
};
