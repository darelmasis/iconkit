import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowDownLeftAndArrowUpRightToCenterIcon } from "iconkit/icons/ArrowDownLeftAndArrowUpRightToCenterIcon";
import { ArrowDownLeftIcon } from "iconkit/icons/ArrowDownLeftIcon";
import { ArrowDownLongIcon } from "iconkit/icons/ArrowDownLongIcon";
import { ArrowDownLongToLineIcon } from "iconkit/icons/ArrowDownLongToLineIcon";
import { ArrowDownRightIcon } from "iconkit/icons/ArrowDownRightIcon";
import { ArrowDownShortWideIcon } from "iconkit/icons/ArrowDownShortWideIcon";
import { ArrowDownSmallBigIcon } from "iconkit/icons/ArrowDownSmallBigIcon";
import { ArrowDownSquareTriangleIcon } from "iconkit/icons/ArrowDownSquareTriangleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowDownLeftAndArrowUpRightToCenterIcon": ArrowDownLeftAndArrowUpRightToCenterIcon,
  "ArrowDownLeftIcon": ArrowDownLeftIcon,
  "ArrowDownLongIcon": ArrowDownLongIcon,
  "ArrowDownLongToLineIcon": ArrowDownLongToLineIcon,
  "ArrowDownRightIcon": ArrowDownRightIcon,
  "ArrowDownShortWideIcon": ArrowDownShortWideIcon,
  "ArrowDownSmallBigIcon": ArrowDownSmallBigIcon,
  "ArrowDownSquareTriangleIcon": ArrowDownSquareTriangleIcon,
};
