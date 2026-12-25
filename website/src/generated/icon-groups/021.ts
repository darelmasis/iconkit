import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowRightIcon } from "iconkit/icons/ArrowRightIcon";
import { ArrowRightLongIcon } from "iconkit/icons/ArrowRightLongIcon";
import { ArrowRightLongToLineIcon } from "iconkit/icons/ArrowRightLongToLineIcon";
import { ArrowRightRotateIcon } from "iconkit/icons/ArrowRightRotateIcon";
import { ArrowRightToArcIcon } from "iconkit/icons/ArrowRightToArcIcon";
import { ArrowRightToBracketIcon } from "iconkit/icons/ArrowRightToBracketIcon";
import { ArrowRightToCityIcon } from "iconkit/icons/ArrowRightToCityIcon";
import { ArrowRightToDottedLineIcon } from "iconkit/icons/ArrowRightToDottedLineIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowRightIcon": ArrowRightIcon,
  "ArrowRightLongIcon": ArrowRightLongIcon,
  "ArrowRightLongToLineIcon": ArrowRightLongToLineIcon,
  "ArrowRightRotateIcon": ArrowRightRotateIcon,
  "ArrowRightToArcIcon": ArrowRightToArcIcon,
  "ArrowRightToBracketIcon": ArrowRightToBracketIcon,
  "ArrowRightToCityIcon": ArrowRightToCityIcon,
  "ArrowRightToDottedLineIcon": ArrowRightToDottedLineIcon,
};
