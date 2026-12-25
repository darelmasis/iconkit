import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CalendarTimesIcon } from "iconkit/icons/CalendarTimesIcon";
import { CalendarUsersIcon } from "iconkit/icons/CalendarUsersIcon";
import { CalendarWeekIcon } from "iconkit/icons/CalendarWeekIcon";
import { CalendarsIcon } from "iconkit/icons/CalendarsIcon";
import { CamcorderIcon } from "iconkit/icons/CamcorderIcon";
import { CameraCctvIcon } from "iconkit/icons/CameraCctvIcon";
import { CameraCircleEllipsisIcon } from "iconkit/icons/CameraCircleEllipsisIcon";
import { CameraCircleIcon } from "iconkit/icons/CameraCircleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CalendarTimesIcon": CalendarTimesIcon,
  "CalendarUsersIcon": CalendarUsersIcon,
  "CalendarWeekIcon": CalendarWeekIcon,
  "CalendarsIcon": CalendarsIcon,
  "CamcorderIcon": CamcorderIcon,
  "CameraCctvIcon": CameraCctvIcon,
  "CameraCircleEllipsisIcon": CameraCircleEllipsisIcon,
  "CameraCircleIcon": CameraCircleIcon,
};
