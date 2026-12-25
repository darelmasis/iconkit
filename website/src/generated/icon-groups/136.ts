import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ClockTwelveThirtyIcon } from "iconkit/icons/ClockTwelveThirtyIcon";
import { ClockTwoIcon } from "iconkit/icons/ClockTwoIcon";
import { ClockTwoThirtyIcon } from "iconkit/icons/ClockTwoThirtyIcon";
import { CloneIcon } from "iconkit/icons/CloneIcon";
import { ClonePlusIcon } from "iconkit/icons/ClonePlusIcon";
import { CloseIcon } from "iconkit/icons/CloseIcon";
import { ClosedCaptioningIcon } from "iconkit/icons/ClosedCaptioningIcon";
import { ClosedCaptioningSlashIcon } from "iconkit/icons/ClosedCaptioningSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ClockTwelveThirtyIcon": ClockTwelveThirtyIcon,
  "ClockTwoIcon": ClockTwoIcon,
  "ClockTwoThirtyIcon": ClockTwoThirtyIcon,
  "CloneIcon": CloneIcon,
  "ClonePlusIcon": ClonePlusIcon,
  "CloseIcon": CloseIcon,
  "ClosedCaptioningIcon": ClosedCaptioningIcon,
  "ClosedCaptioningSlashIcon": ClosedCaptioningSlashIcon,
};
