import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowRightToFileIcon } from "iconkit/icons/ArrowRightToFileIcon";
import { ArrowRightToLineIcon } from "iconkit/icons/ArrowRightToLineIcon";
import { ArrowRotateLeft10Icon } from "iconkit/icons/ArrowRotateLeft10Icon";
import { ArrowRotateLeft15Icon } from "iconkit/icons/ArrowRotateLeft15Icon";
import { ArrowRotateLeft30Icon } from "iconkit/icons/ArrowRotateLeft30Icon";
import { ArrowRotateRight10Icon } from "iconkit/icons/ArrowRotateRight10Icon";
import { ArrowRotateRight15Icon } from "iconkit/icons/ArrowRotateRight15Icon";
import { ArrowRotateRight30Icon } from "iconkit/icons/ArrowRotateRight30Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowRightToFileIcon": ArrowRightToFileIcon,
  "ArrowRightToLineIcon": ArrowRightToLineIcon,
  "ArrowRotateLeft10Icon": ArrowRotateLeft10Icon,
  "ArrowRotateLeft15Icon": ArrowRotateLeft15Icon,
  "ArrowRotateLeft30Icon": ArrowRotateLeft30Icon,
  "ArrowRotateRight10Icon": ArrowRotateRight10Icon,
  "ArrowRotateRight15Icon": ArrowRotateRight15Icon,
  "ArrowRotateRight30Icon": ArrowRotateRight30Icon,
};
