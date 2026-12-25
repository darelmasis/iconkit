import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RectangleTimesIcon } from "iconkit/icons/RectangleTimesIcon";
import { RectangleVerticalHistoryIcon } from "iconkit/icons/RectangleVerticalHistoryIcon";
import { RectangleVideoOnDemandIcon } from "iconkit/icons/RectangleVideoOnDemandIcon";
import { RectangleWideIcon } from "iconkit/icons/RectangleWideIcon";
import { RectanglesMixedIcon } from "iconkit/icons/RectanglesMixedIcon";
import { RecycleIcon } from "iconkit/icons/RecycleIcon";
import { RedRiverIcon } from "iconkit/icons/RedRiverIcon";
import { RedditAlienIcon } from "iconkit/icons/RedditAlienIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RectangleTimesIcon": RectangleTimesIcon,
  "RectangleVerticalHistoryIcon": RectangleVerticalHistoryIcon,
  "RectangleVideoOnDemandIcon": RectangleVideoOnDemandIcon,
  "RectangleWideIcon": RectangleWideIcon,
  "RectanglesMixedIcon": RectanglesMixedIcon,
  "RecycleIcon": RecycleIcon,
  "RedRiverIcon": RedRiverIcon,
  "RedditAlienIcon": RedditAlienIcon,
};
