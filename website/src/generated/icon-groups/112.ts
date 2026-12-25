import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Circle9Icon } from "iconkit/icons/Circle9Icon";
import { CircleAIcon } from "iconkit/icons/CircleAIcon";
import { CircleAmpersandIcon } from "iconkit/icons/CircleAmpersandIcon";
import { CircleArrowDownLeftIcon } from "iconkit/icons/CircleArrowDownLeftIcon";
import { CircleArrowDownRightIcon } from "iconkit/icons/CircleArrowDownRightIcon";
import { CircleArrowUpLeftIcon } from "iconkit/icons/CircleArrowUpLeftIcon";
import { CircleArrowUpRightIcon } from "iconkit/icons/CircleArrowUpRightIcon";
import { CircleAustralIcon } from "iconkit/icons/CircleAustralIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Circle9Icon": Circle9Icon,
  "CircleAIcon": CircleAIcon,
  "CircleAmpersandIcon": CircleAmpersandIcon,
  "CircleArrowDownLeftIcon": CircleArrowDownLeftIcon,
  "CircleArrowDownRightIcon": CircleArrowDownRightIcon,
  "CircleArrowUpLeftIcon": CircleArrowUpLeftIcon,
  "CircleArrowUpRightIcon": CircleArrowUpRightIcon,
  "CircleAustralIcon": CircleAustralIcon,
};
