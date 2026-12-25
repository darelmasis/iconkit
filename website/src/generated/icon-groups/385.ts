import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PlayFlipIcon } from "iconkit/icons/PlayFlipIcon";
import { PlayIcon } from "iconkit/icons/PlayIcon";
import { PlayPauseIcon } from "iconkit/icons/PlayPauseIcon";
import { PlaystationIcon } from "iconkit/icons/PlaystationIcon";
import { PlugCircleBoltIcon } from "iconkit/icons/PlugCircleBoltIcon";
import { PlugCircleCheckIcon } from "iconkit/icons/PlugCircleCheckIcon";
import { PlugCircleExclamationIcon } from "iconkit/icons/PlugCircleExclamationIcon";
import { PlugCircleMinusIcon } from "iconkit/icons/PlugCircleMinusIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PlayFlipIcon": PlayFlipIcon,
  "PlayIcon": PlayIcon,
  "PlayPauseIcon": PlayPauseIcon,
  "PlaystationIcon": PlaystationIcon,
  "PlugCircleBoltIcon": PlugCircleBoltIcon,
  "PlugCircleCheckIcon": PlugCircleCheckIcon,
  "PlugCircleExclamationIcon": PlugCircleExclamationIcon,
  "PlugCircleMinusIcon": PlugCircleMinusIcon,
};
