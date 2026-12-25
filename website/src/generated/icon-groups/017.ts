import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowDownToArcIcon } from "iconkit/icons/ArrowDownToArcIcon";
import { ArrowDownToBracketIcon } from "iconkit/icons/ArrowDownToBracketIcon";
import { ArrowDownToDottedLineIcon } from "iconkit/icons/ArrowDownToDottedLineIcon";
import { ArrowDownToLineIcon } from "iconkit/icons/ArrowDownToLineIcon";
import { ArrowDownToSquareIcon } from "iconkit/icons/ArrowDownToSquareIcon";
import { ArrowDownTriangleSquareIcon } from "iconkit/icons/ArrowDownTriangleSquareIcon";
import { ArrowDownUpAcrossLineIcon } from "iconkit/icons/ArrowDownUpAcrossLineIcon";
import { ArrowDownUpLockIcon } from "iconkit/icons/ArrowDownUpLockIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowDownToArcIcon": ArrowDownToArcIcon,
  "ArrowDownToBracketIcon": ArrowDownToBracketIcon,
  "ArrowDownToDottedLineIcon": ArrowDownToDottedLineIcon,
  "ArrowDownToLineIcon": ArrowDownToLineIcon,
  "ArrowDownToSquareIcon": ArrowDownToSquareIcon,
  "ArrowDownTriangleSquareIcon": ArrowDownTriangleSquareIcon,
  "ArrowDownUpAcrossLineIcon": ArrowDownUpAcrossLineIcon,
  "ArrowDownUpLockIcon": ArrowDownUpLockIcon,
};
