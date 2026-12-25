import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleShareNodesIcon } from "iconkit/icons/CircleShareNodesIcon";
import { CircleShekelIcon } from "iconkit/icons/CircleShekelIcon";
import { CircleSmallIcon } from "iconkit/icons/CircleSmallIcon";
import { CircleSortDownIcon } from "iconkit/icons/CircleSortDownIcon";
import { CircleSortIcon } from "iconkit/icons/CircleSortIcon";
import { CircleSortUpIcon } from "iconkit/icons/CircleSortUpIcon";
import { CircleStarIcon } from "iconkit/icons/CircleStarIcon";
import { CircleSterlingIcon } from "iconkit/icons/CircleSterlingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleShareNodesIcon": CircleShareNodesIcon,
  "CircleShekelIcon": CircleShekelIcon,
  "CircleSmallIcon": CircleSmallIcon,
  "CircleSortDownIcon": CircleSortDownIcon,
  "CircleSortIcon": CircleSortIcon,
  "CircleSortUpIcon": CircleSortUpIcon,
  "CircleStarIcon": CircleStarIcon,
  "CircleSterlingIcon": CircleSterlingIcon,
};
