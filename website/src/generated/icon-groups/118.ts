import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleHalfHorizontalIcon } from "iconkit/icons/CircleHalfHorizontalIcon";
import { CircleHalfIcon } from "iconkit/icons/CircleHalfIcon";
import { CircleHalfStrokeHorizontalIcon } from "iconkit/icons/CircleHalfStrokeHorizontalIcon";
import { CircleHeartIcon } from "iconkit/icons/CircleHeartIcon";
import { CircleHouseIcon } from "iconkit/icons/CircleHouseIcon";
import { CircleHryvniaIcon } from "iconkit/icons/CircleHryvniaIcon";
import { CircleIIcon } from "iconkit/icons/CircleIIcon";
import { CircleIcon } from "iconkit/icons/CircleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleHalfHorizontalIcon": CircleHalfHorizontalIcon,
  "CircleHalfIcon": CircleHalfIcon,
  "CircleHalfStrokeHorizontalIcon": CircleHalfStrokeHorizontalIcon,
  "CircleHeartIcon": CircleHeartIcon,
  "CircleHouseIcon": CircleHouseIcon,
  "CircleHryvniaIcon": CircleHryvniaIcon,
  "CircleIIcon": CircleIIcon,
  "CircleIcon": CircleIcon,
};
