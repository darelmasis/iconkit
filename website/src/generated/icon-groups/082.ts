import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CalendarCircleMinusIcon } from "iconkit/icons/CalendarCircleMinusIcon";
import { CalendarCirclePlusIcon } from "iconkit/icons/CalendarCirclePlusIcon";
import { CalendarCircleUserIcon } from "iconkit/icons/CalendarCircleUserIcon";
import { CalendarClockIcon } from "iconkit/icons/CalendarClockIcon";
import { CalendarDayIcon } from "iconkit/icons/CalendarDayIcon";
import { CalendarEditIcon } from "iconkit/icons/CalendarEditIcon";
import { CalendarExclamationIcon } from "iconkit/icons/CalendarExclamationIcon";
import { CalendarHeartIcon } from "iconkit/icons/CalendarHeartIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CalendarCircleMinusIcon": CalendarCircleMinusIcon,
  "CalendarCirclePlusIcon": CalendarCirclePlusIcon,
  "CalendarCircleUserIcon": CalendarCircleUserIcon,
  "CalendarClockIcon": CalendarClockIcon,
  "CalendarDayIcon": CalendarDayIcon,
  "CalendarEditIcon": CalendarEditIcon,
  "CalendarExclamationIcon": CalendarExclamationIcon,
  "CalendarHeartIcon": CalendarHeartIcon,
};
