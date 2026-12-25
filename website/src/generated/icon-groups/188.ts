import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ElementorIcon } from "iconkit/icons/ElementorIcon";
import { ElephantIcon } from "iconkit/icons/ElephantIcon";
import { ElevatorIcon } from "iconkit/icons/ElevatorIcon";
import { EllipsisHAltIcon } from "iconkit/icons/EllipsisHAltIcon";
import { EllipsisIcon } from "iconkit/icons/EllipsisIcon";
import { EllipsisStrokeVerticalIcon } from "iconkit/icons/EllipsisStrokeVerticalIcon";
import { EllipsisVIcon } from "iconkit/icons/EllipsisVIcon";
import { ElloIcon } from "iconkit/icons/ElloIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ElementorIcon": ElementorIcon,
  "ElephantIcon": ElephantIcon,
  "ElevatorIcon": ElevatorIcon,
  "EllipsisHAltIcon": EllipsisHAltIcon,
  "EllipsisIcon": EllipsisIcon,
  "EllipsisStrokeVerticalIcon": EllipsisStrokeVerticalIcon,
  "EllipsisVIcon": EllipsisVIcon,
  "ElloIcon": ElloIcon,
};
