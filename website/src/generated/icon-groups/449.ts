import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareLetterboxdIcon } from "iconkit/icons/SquareLetterboxdIcon";
import { SquareLinkedinIcon } from "iconkit/icons/SquareLinkedinIcon";
import { SquareLiraIcon } from "iconkit/icons/SquareLiraIcon";
import { SquareListIcon } from "iconkit/icons/SquareListIcon";
import { SquareLitecoinIcon } from "iconkit/icons/SquareLitecoinIcon";
import { SquareMIcon } from "iconkit/icons/SquareMIcon";
import { SquareMalaysianRinggitIcon } from "iconkit/icons/SquareMalaysianRinggitIcon";
import { SquareManatIcon } from "iconkit/icons/SquareManatIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareLetterboxdIcon": SquareLetterboxdIcon,
  "SquareLinkedinIcon": SquareLinkedinIcon,
  "SquareLiraIcon": SquareLiraIcon,
  "SquareListIcon": SquareListIcon,
  "SquareLitecoinIcon": SquareLitecoinIcon,
  "SquareMIcon": SquareMIcon,
  "SquareMalaysianRinggitIcon": SquareMalaysianRinggitIcon,
  "SquareManatIcon": SquareManatIcon,
};
