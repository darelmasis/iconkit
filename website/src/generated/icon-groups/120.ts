import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleLitecoinIcon } from "iconkit/icons/CircleLitecoinIcon";
import { CircleLocationArrowIcon } from "iconkit/icons/CircleLocationArrowIcon";
import { CircleMIcon } from "iconkit/icons/CircleMIcon";
import { CircleMalaysianRinggitIcon } from "iconkit/icons/CircleMalaysianRinggitIcon";
import { CircleManatIcon } from "iconkit/icons/CircleManatIcon";
import { CircleMicrophoneIcon } from "iconkit/icons/CircleMicrophoneIcon";
import { CircleMicrophoneLinesIcon } from "iconkit/icons/CircleMicrophoneLinesIcon";
import { CircleMillIcon } from "iconkit/icons/CircleMillIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleLitecoinIcon": CircleLitecoinIcon,
  "CircleLocationArrowIcon": CircleLocationArrowIcon,
  "CircleMIcon": CircleMIcon,
  "CircleMalaysianRinggitIcon": CircleMalaysianRinggitIcon,
  "CircleManatIcon": CircleManatIcon,
  "CircleMicrophoneIcon": CircleMicrophoneIcon,
  "CircleMicrophoneLinesIcon": CircleMicrophoneLinesIcon,
  "CircleMillIcon": CircleMillIcon,
};
