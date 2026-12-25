import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HeartCircleMinusIcon } from "iconkit/icons/HeartCircleMinusIcon";
import { HeartCirclePlusIcon } from "iconkit/icons/HeartCirclePlusIcon";
import { HeartCircleXmarkIcon } from "iconkit/icons/HeartCircleXmarkIcon";
import { HeartHalfAltIcon } from "iconkit/icons/HeartHalfAltIcon";
import { HeartHalfIcon } from "iconkit/icons/HeartHalfIcon";
import { HeartIcon } from "iconkit/icons/HeartIcon";
import { HeartMusicCameraBoltIcon } from "iconkit/icons/HeartMusicCameraBoltIcon";
import { HeartPulseIcon } from "iconkit/icons/HeartPulseIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HeartCircleMinusIcon": HeartCircleMinusIcon,
  "HeartCirclePlusIcon": HeartCirclePlusIcon,
  "HeartCircleXmarkIcon": HeartCircleXmarkIcon,
  "HeartHalfAltIcon": HeartHalfAltIcon,
  "HeartHalfIcon": HeartHalfIcon,
  "HeartIcon": HeartIcon,
  "HeartMusicCameraBoltIcon": HeartMusicCameraBoltIcon,
  "HeartPulseIcon": HeartPulseIcon,
};
