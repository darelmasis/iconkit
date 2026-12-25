import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ClipboardUserIcon } from "iconkit/icons/ClipboardUserIcon";
import { ClockDeskIcon } from "iconkit/icons/ClockDeskIcon";
import { ClockEightIcon } from "iconkit/icons/ClockEightIcon";
import { ClockEightThirtyIcon } from "iconkit/icons/ClockEightThirtyIcon";
import { ClockElevenIcon } from "iconkit/icons/ClockElevenIcon";
import { ClockElevenThirtyIcon } from "iconkit/icons/ClockElevenThirtyIcon";
import { ClockFiveIcon } from "iconkit/icons/ClockFiveIcon";
import { ClockFiveThirtyIcon } from "iconkit/icons/ClockFiveThirtyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ClipboardUserIcon": ClipboardUserIcon,
  "ClockDeskIcon": ClockDeskIcon,
  "ClockEightIcon": ClockEightIcon,
  "ClockEightThirtyIcon": ClockEightThirtyIcon,
  "ClockElevenIcon": ClockElevenIcon,
  "ClockElevenThirtyIcon": ClockElevenThirtyIcon,
  "ClockFiveIcon": ClockFiveIcon,
  "ClockFiveThirtyIcon": ClockFiveThirtyIcon,
};
