import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ClockSevenThirtyIcon } from "iconkit/icons/ClockSevenThirtyIcon";
import { ClockSixIcon } from "iconkit/icons/ClockSixIcon";
import { ClockSixThirtyIcon } from "iconkit/icons/ClockSixThirtyIcon";
import { ClockTenIcon } from "iconkit/icons/ClockTenIcon";
import { ClockTenThirtyIcon } from "iconkit/icons/ClockTenThirtyIcon";
import { ClockThreeIcon } from "iconkit/icons/ClockThreeIcon";
import { ClockThreeThirtyIcon } from "iconkit/icons/ClockThreeThirtyIcon";
import { ClockTwelveIcon } from "iconkit/icons/ClockTwelveIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ClockSevenThirtyIcon": ClockSevenThirtyIcon,
  "ClockSixIcon": ClockSixIcon,
  "ClockSixThirtyIcon": ClockSixThirtyIcon,
  "ClockTenIcon": ClockTenIcon,
  "ClockTenThirtyIcon": ClockTenThirtyIcon,
  "ClockThreeIcon": ClockThreeIcon,
  "ClockThreeThirtyIcon": ClockThreeThirtyIcon,
  "ClockTwelveIcon": ClockTwelveIcon,
};
