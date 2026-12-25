import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CalendarIcon } from "iconkit/icons/CalendarIcon";
import { CalendarImageIcon } from "iconkit/icons/CalendarImageIcon";
import { CalendarLinesIcon } from "iconkit/icons/CalendarLinesIcon";
import { CalendarLinesPenIcon } from "iconkit/icons/CalendarLinesPenIcon";
import { CalendarMinusIcon } from "iconkit/icons/CalendarMinusIcon";
import { CalendarPlusIcon } from "iconkit/icons/CalendarPlusIcon";
import { CalendarRangeIcon } from "iconkit/icons/CalendarRangeIcon";
import { CalendarStarIcon } from "iconkit/icons/CalendarStarIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CalendarIcon": CalendarIcon,
  "CalendarImageIcon": CalendarImageIcon,
  "CalendarLinesIcon": CalendarLinesIcon,
  "CalendarLinesPenIcon": CalendarLinesPenIcon,
  "CalendarMinusIcon": CalendarMinusIcon,
  "CalendarPlusIcon": CalendarPlusIcon,
  "CalendarRangeIcon": CalendarRangeIcon,
  "CalendarStarIcon": CalendarStarIcon,
};
