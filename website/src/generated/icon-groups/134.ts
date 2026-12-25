import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ClockFourThirtyIcon } from "iconkit/icons/ClockFourThirtyIcon";
import { ClockIcon } from "iconkit/icons/ClockIcon";
import { ClockNineIcon } from "iconkit/icons/ClockNineIcon";
import { ClockNineThirtyIcon } from "iconkit/icons/ClockNineThirtyIcon";
import { ClockOneIcon } from "iconkit/icons/ClockOneIcon";
import { ClockOneThirtyIcon } from "iconkit/icons/ClockOneThirtyIcon";
import { ClockRotateLeftIcon } from "iconkit/icons/ClockRotateLeftIcon";
import { ClockSevenIcon } from "iconkit/icons/ClockSevenIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ClockFourThirtyIcon": ClockFourThirtyIcon,
  "ClockIcon": ClockIcon,
  "ClockNineIcon": ClockNineIcon,
  "ClockNineThirtyIcon": ClockNineThirtyIcon,
  "ClockOneIcon": ClockOneIcon,
  "ClockOneThirtyIcon": ClockOneThirtyIcon,
  "ClockRotateLeftIcon": ClockRotateLeftIcon,
  "ClockSevenIcon": ClockSevenIcon,
};
