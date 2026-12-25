import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleMinusIcon } from "iconkit/icons/CircleMinusIcon";
import { CircleMoonIcon } from "iconkit/icons/CircleMoonIcon";
import { CircleNIcon } from "iconkit/icons/CircleNIcon";
import { CircleNairaIcon } from "iconkit/icons/CircleNairaIcon";
import { CircleNodesIcon } from "iconkit/icons/CircleNodesIcon";
import { CircleNorwegianKroneIcon } from "iconkit/icons/CircleNorwegianKroneIcon";
import { CircleNotchIcon } from "iconkit/icons/CircleNotchIcon";
import { CircleOIcon } from "iconkit/icons/CircleOIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleMinusIcon": CircleMinusIcon,
  "CircleMoonIcon": CircleMoonIcon,
  "CircleNIcon": CircleNIcon,
  "CircleNairaIcon": CircleNairaIcon,
  "CircleNodesIcon": CircleNodesIcon,
  "CircleNorwegianKroneIcon": CircleNorwegianKroneIcon,
  "CircleNotchIcon": CircleNotchIcon,
  "CircleOIcon": CircleOIcon,
};
