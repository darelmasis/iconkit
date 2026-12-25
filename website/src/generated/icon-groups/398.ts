import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RectangleMinusIcon } from "iconkit/icons/RectangleMinusIcon";
import { RectangleNAIcon } from "iconkit/icons/RectangleNAIcon";
import { RectangleNewIcon } from "iconkit/icons/RectangleNewIcon";
import { RectanglePlusIcon } from "iconkit/icons/RectanglePlusIcon";
import { RectanglePortraitIcon } from "iconkit/icons/RectanglePortraitIcon";
import { RectangleSdIcon } from "iconkit/icons/RectangleSdIcon";
import { RectangleTallIcon } from "iconkit/icons/RectangleTallIcon";
import { RectangleTerminalIcon } from "iconkit/icons/RectangleTerminalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RectangleMinusIcon": RectangleMinusIcon,
  "RectangleNAIcon": RectangleNAIcon,
  "RectangleNewIcon": RectangleNewIcon,
  "RectanglePlusIcon": RectanglePlusIcon,
  "RectanglePortraitIcon": RectanglePortraitIcon,
  "RectangleSdIcon": RectangleSdIcon,
  "RectangleTallIcon": RectangleTallIcon,
  "RectangleTerminalIcon": RectangleTerminalIcon,
};
