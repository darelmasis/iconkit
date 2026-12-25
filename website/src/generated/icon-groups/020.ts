import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowLeftToLineIcon } from "iconkit/icons/ArrowLeftToLineIcon";
import { ArrowPointerIcon } from "iconkit/icons/ArrowPointerIcon";
import { ArrowProgressIcon } from "iconkit/icons/ArrowProgressIcon";
import { ArrowRightArrowLeftIcon } from "iconkit/icons/ArrowRightArrowLeftIcon";
import { ArrowRightFromArcIcon } from "iconkit/icons/ArrowRightFromArcIcon";
import { ArrowRightFromBracketIcon } from "iconkit/icons/ArrowRightFromBracketIcon";
import { ArrowRightFromDottedLineIcon } from "iconkit/icons/ArrowRightFromDottedLineIcon";
import { ArrowRightFromFileIcon } from "iconkit/icons/ArrowRightFromFileIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowLeftToLineIcon": ArrowLeftToLineIcon,
  "ArrowPointerIcon": ArrowPointerIcon,
  "ArrowProgressIcon": ArrowProgressIcon,
  "ArrowRightArrowLeftIcon": ArrowRightArrowLeftIcon,
  "ArrowRightFromArcIcon": ArrowRightFromArcIcon,
  "ArrowRightFromBracketIcon": ArrowRightFromBracketIcon,
  "ArrowRightFromDottedLineIcon": ArrowRightFromDottedLineIcon,
  "ArrowRightFromFileIcon": ArrowRightFromFileIcon,
};
