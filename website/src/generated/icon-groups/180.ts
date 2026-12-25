import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DownFromBracketIcon } from "iconkit/icons/DownFromBracketIcon";
import { DownFromDottedLineIcon } from "iconkit/icons/DownFromDottedLineIcon";
import { DownLeftIcon } from "iconkit/icons/DownLeftIcon";
import { DownLongIcon } from "iconkit/icons/DownLongIcon";
import { DownLongToLineIcon } from "iconkit/icons/DownLongToLineIcon";
import { DownRightIcon } from "iconkit/icons/DownRightIcon";
import { DownToBracketIcon } from "iconkit/icons/DownToBracketIcon";
import { DownToDottedLineIcon } from "iconkit/icons/DownToDottedLineIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DownFromBracketIcon": DownFromBracketIcon,
  "DownFromDottedLineIcon": DownFromDottedLineIcon,
  "DownLeftIcon": DownLeftIcon,
  "DownLongIcon": DownLongIcon,
  "DownLongToLineIcon": DownLongToLineIcon,
  "DownRightIcon": DownRightIcon,
  "DownToBracketIcon": DownToBracketIcon,
  "DownToDottedLineIcon": DownToDottedLineIcon,
};
