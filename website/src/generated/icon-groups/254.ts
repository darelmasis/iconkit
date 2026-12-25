import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GrillIcon } from "iconkit/icons/GrillIcon";
import { GripDotsIcon } from "iconkit/icons/GripDotsIcon";
import { GripDotsVerticalIcon } from "iconkit/icons/GripDotsVerticalIcon";
import { GripLinesIcon } from "iconkit/icons/GripLinesIcon";
import { GripLinesVerticalIcon } from "iconkit/icons/GripLinesVerticalIcon";
import { GripfireIcon } from "iconkit/icons/GripfireIcon";
import { GroupArrowsRotateIcon } from "iconkit/icons/GroupArrowsRotateIcon";
import { GruntIcon } from "iconkit/icons/GruntIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GrillIcon": GrillIcon,
  "GripDotsIcon": GripDotsIcon,
  "GripDotsVerticalIcon": GripDotsVerticalIcon,
  "GripLinesIcon": GripLinesIcon,
  "GripLinesVerticalIcon": GripLinesVerticalIcon,
  "GripfireIcon": GripfireIcon,
  "GroupArrowsRotateIcon": GroupArrowsRotateIcon,
  "GruntIcon": GruntIcon,
};
