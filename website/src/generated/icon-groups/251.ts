import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GrapesIcon } from "iconkit/icons/GrapesIcon";
import { GrateDropletIcon } from "iconkit/icons/GrateDropletIcon";
import { GrateIcon } from "iconkit/icons/GrateIcon";
import { GratipayIcon } from "iconkit/icons/GratipayIcon";
import { GravIcon } from "iconkit/icons/GravIcon";
import { GreaterThanEqualIcon } from "iconkit/icons/GreaterThanEqualIcon";
import { GreaterThanIcon } from "iconkit/icons/GreaterThanIcon";
import { Grid2Icon } from "iconkit/icons/Grid2Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GrapesIcon": GrapesIcon,
  "GrateDropletIcon": GrateDropletIcon,
  "GrateIcon": GrateIcon,
  "GratipayIcon": GratipayIcon,
  "GravIcon": GravIcon,
  "GreaterThanEqualIcon": GreaterThanEqualIcon,
  "GreaterThanIcon": GreaterThanIcon,
  "Grid2Icon": Grid2Icon,
};
