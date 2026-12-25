import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowUpToDottedLineIcon } from "iconkit/icons/ArrowUpToDottedLineIcon";
import { ArrowUpTriangleSquareIcon } from "iconkit/icons/ArrowUpTriangleSquareIcon";
import { ArrowUpWideShortIcon } from "iconkit/icons/ArrowUpWideShortIcon";
import { ArrowUpZAIcon } from "iconkit/icons/ArrowUpZAIcon";
import { ArrowsAltHIcon } from "iconkit/icons/ArrowsAltHIcon";
import { ArrowsAltIcon } from "iconkit/icons/ArrowsAltIcon";
import { ArrowsAltVIcon } from "iconkit/icons/ArrowsAltVIcon";
import { ArrowsCrossIcon } from "iconkit/icons/ArrowsCrossIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowUpToDottedLineIcon": ArrowUpToDottedLineIcon,
  "ArrowUpTriangleSquareIcon": ArrowUpTriangleSquareIcon,
  "ArrowUpWideShortIcon": ArrowUpWideShortIcon,
  "ArrowUpZAIcon": ArrowUpZAIcon,
  "ArrowsAltHIcon": ArrowsAltHIcon,
  "ArrowsAltIcon": ArrowsAltIcon,
  "ArrowsAltVIcon": ArrowsAltVIcon,
  "ArrowsCrossIcon": ArrowsCrossIcon,
};
