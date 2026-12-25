import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TimelineIcon } from "iconkit/icons/TimelineIcon";
import { TimerIcon } from "iconkit/icons/TimerIcon";
import { TimesToSlotIcon } from "iconkit/icons/TimesToSlotIcon";
import { TireFlatIcon } from "iconkit/icons/TireFlatIcon";
import { TireIcon } from "iconkit/icons/TireIcon";
import { TirePressureWarningIcon } from "iconkit/icons/TirePressureWarningIcon";
import { TireRuggedIcon } from "iconkit/icons/TireRuggedIcon";
import { ToggleLargeOffIcon } from "iconkit/icons/ToggleLargeOffIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TimelineIcon": TimelineIcon,
  "TimerIcon": TimerIcon,
  "TimesToSlotIcon": TimesToSlotIcon,
  "TireFlatIcon": TireFlatIcon,
  "TireIcon": TireIcon,
  "TirePressureWarningIcon": TirePressureWarningIcon,
  "TireRuggedIcon": TireRuggedIcon,
  "ToggleLargeOffIcon": ToggleLargeOffIcon,
};
