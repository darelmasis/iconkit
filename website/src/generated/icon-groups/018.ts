import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowDownWideShortIcon } from "iconkit/icons/ArrowDownWideShortIcon";
import { ArrowDownZAIcon } from "iconkit/icons/ArrowDownZAIcon";
import { ArrowFromBottomIcon } from "iconkit/icons/ArrowFromBottomIcon";
import { ArrowFromLeftIcon } from "iconkit/icons/ArrowFromLeftIcon";
import { ArrowFromRightIcon } from "iconkit/icons/ArrowFromRightIcon";
import { ArrowLeftArrowRightIcon } from "iconkit/icons/ArrowLeftArrowRightIcon";
import { ArrowLeftFromArcIcon } from "iconkit/icons/ArrowLeftFromArcIcon";
import { ArrowLeftFromBracketIcon } from "iconkit/icons/ArrowLeftFromBracketIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowDownWideShortIcon": ArrowDownWideShortIcon,
  "ArrowDownZAIcon": ArrowDownZAIcon,
  "ArrowFromBottomIcon": ArrowFromBottomIcon,
  "ArrowFromLeftIcon": ArrowFromLeftIcon,
  "ArrowFromRightIcon": ArrowFromRightIcon,
  "ArrowLeftArrowRightIcon": ArrowLeftArrowRightIcon,
  "ArrowLeftFromArcIcon": ArrowLeftFromArcIcon,
  "ArrowLeftFromBracketIcon": ArrowLeftFromBracketIcon,
};
