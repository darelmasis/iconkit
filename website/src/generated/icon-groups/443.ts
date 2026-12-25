import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareBlueskyIcon } from "iconkit/icons/SquareBlueskyIcon";
import { SquareBoltIcon } from "iconkit/icons/SquareBoltIcon";
import { SquareBrazilianRealIcon } from "iconkit/icons/SquareBrazilianRealIcon";
import { SquareBuildAwesomeStrokeIcon } from "iconkit/icons/SquareBuildAwesomeStrokeIcon";
import { SquareCIcon } from "iconkit/icons/SquareCIcon";
import { SquareCediIcon } from "iconkit/icons/SquareCediIcon";
import { SquareCentIcon } from "iconkit/icons/SquareCentIcon";
import { SquareChfIcon } from "iconkit/icons/SquareChfIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareBlueskyIcon": SquareBlueskyIcon,
  "SquareBoltIcon": SquareBoltIcon,
  "SquareBrazilianRealIcon": SquareBrazilianRealIcon,
  "SquareBuildAwesomeStrokeIcon": SquareBuildAwesomeStrokeIcon,
  "SquareCIcon": SquareCIcon,
  "SquareCediIcon": SquareCediIcon,
  "SquareCentIcon": SquareCentIcon,
  "SquareChfIcon": SquareChfIcon,
};
