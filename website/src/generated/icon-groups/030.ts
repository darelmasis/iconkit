import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowsDownToLineIcon } from "iconkit/icons/ArrowsDownToLineIcon";
import { ArrowsDownToPeopleIcon } from "iconkit/icons/ArrowsDownToPeopleIcon";
import { ArrowsFromDottedLineIcon } from "iconkit/icons/ArrowsFromDottedLineIcon";
import { ArrowsFromLineIcon } from "iconkit/icons/ArrowsFromLineIcon";
import { ArrowsHIcon } from "iconkit/icons/ArrowsHIcon";
import { ArrowsIcon } from "iconkit/icons/ArrowsIcon";
import { ArrowsLeftRightToLineIcon } from "iconkit/icons/ArrowsLeftRightToLineIcon";
import { ArrowsMaximizeIcon } from "iconkit/icons/ArrowsMaximizeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowsDownToLineIcon": ArrowsDownToLineIcon,
  "ArrowsDownToPeopleIcon": ArrowsDownToPeopleIcon,
  "ArrowsFromDottedLineIcon": ArrowsFromDottedLineIcon,
  "ArrowsFromLineIcon": ArrowsFromLineIcon,
  "ArrowsHIcon": ArrowsHIcon,
  "ArrowsIcon": ArrowsIcon,
  "ArrowsLeftRightToLineIcon": ArrowsLeftRightToLineIcon,
  "ArrowsMaximizeIcon": ArrowsMaximizeIcon,
};
