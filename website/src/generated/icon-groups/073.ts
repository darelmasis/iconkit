import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BroomBallIcon } from "iconkit/icons/BroomBallIcon";
import { BroomIcon } from "iconkit/icons/BroomIcon";
import { BroomWideIcon } from "iconkit/icons/BroomWideIcon";
import { BrowserIcon } from "iconkit/icons/BrowserIcon";
import { BrowsersIcon } from "iconkit/icons/BrowsersIcon";
import { BrushIcon } from "iconkit/icons/BrushIcon";
import { BtcIcon } from "iconkit/icons/BtcIcon";
import { BucketIcon } from "iconkit/icons/BucketIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BroomBallIcon": BroomBallIcon,
  "BroomIcon": BroomIcon,
  "BroomWideIcon": BroomWideIcon,
  "BrowserIcon": BrowserIcon,
  "BrowsersIcon": BrowsersIcon,
  "BrushIcon": BrushIcon,
  "BtcIcon": BtcIcon,
  "BucketIcon": BucketIcon,
};
