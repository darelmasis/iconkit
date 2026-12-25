import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TurntableIcon } from "iconkit/icons/TurntableIcon";
import { TurtleIcon } from "iconkit/icons/TurtleIcon";
import { TvMusicIcon } from "iconkit/icons/TvMusicIcon";
import { TvRetroIcon } from "iconkit/icons/TvRetroIcon";
import { TwitchIcon } from "iconkit/icons/TwitchIcon";
import { TwitterIcon } from "iconkit/icons/TwitterIcon";
import { TypescriptIcon } from "iconkit/icons/TypescriptIcon";
import { TypewriterIcon } from "iconkit/icons/TypewriterIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TurntableIcon": TurntableIcon,
  "TurtleIcon": TurtleIcon,
  "TvMusicIcon": TvMusicIcon,
  "TvRetroIcon": TvRetroIcon,
  "TwitchIcon": TwitchIcon,
  "TwitterIcon": TwitterIcon,
  "TypescriptIcon": TypescriptIcon,
  "TypewriterIcon": TypewriterIcon,
};
