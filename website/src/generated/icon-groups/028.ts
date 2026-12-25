import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowUpRightDotsIcon } from "iconkit/icons/ArrowUpRightDotsIcon";
import { ArrowUpRightFromSquareIcon } from "iconkit/icons/ArrowUpRightFromSquareIcon";
import { ArrowUpRightIcon } from "iconkit/icons/ArrowUpRightIcon";
import { ArrowUpShortWideIcon } from "iconkit/icons/ArrowUpShortWideIcon";
import { ArrowUpSmallBigIcon } from "iconkit/icons/ArrowUpSmallBigIcon";
import { ArrowUpSquareTriangleIcon } from "iconkit/icons/ArrowUpSquareTriangleIcon";
import { ArrowUpToArcIcon } from "iconkit/icons/ArrowUpToArcIcon";
import { ArrowUpToBracketIcon } from "iconkit/icons/ArrowUpToBracketIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowUpRightDotsIcon": ArrowUpRightDotsIcon,
  "ArrowUpRightFromSquareIcon": ArrowUpRightFromSquareIcon,
  "ArrowUpRightIcon": ArrowUpRightIcon,
  "ArrowUpShortWideIcon": ArrowUpShortWideIcon,
  "ArrowUpSmallBigIcon": ArrowUpSmallBigIcon,
  "ArrowUpSquareTriangleIcon": ArrowUpSquareTriangleIcon,
  "ArrowUpToArcIcon": ArrowUpToArcIcon,
  "ArrowUpToBracketIcon": ArrowUpToBracketIcon,
};
