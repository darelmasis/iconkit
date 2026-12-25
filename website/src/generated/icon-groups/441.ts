import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Square7Icon } from "iconkit/icons/Square7Icon";
import { Square8Icon } from "iconkit/icons/Square8Icon";
import { Square9Icon } from "iconkit/icons/Square9Icon";
import { SquareAIcon } from "iconkit/icons/SquareAIcon";
import { SquareALockIcon } from "iconkit/icons/SquareALockIcon";
import { SquareAmpersandIcon } from "iconkit/icons/SquareAmpersandIcon";
import { SquareArrowDownLeftIcon } from "iconkit/icons/SquareArrowDownLeftIcon";
import { SquareArrowDownRightIcon } from "iconkit/icons/SquareArrowDownRightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Square7Icon": Square7Icon,
  "Square8Icon": Square8Icon,
  "Square9Icon": Square9Icon,
  "SquareAIcon": SquareAIcon,
  "SquareALockIcon": SquareALockIcon,
  "SquareAmpersandIcon": SquareAmpersandIcon,
  "SquareArrowDownLeftIcon": SquareArrowDownLeftIcon,
  "SquareArrowDownRightIcon": SquareArrowDownRightIcon,
};
