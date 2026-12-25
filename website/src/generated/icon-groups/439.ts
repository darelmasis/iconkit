import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SpiralIcon } from "iconkit/icons/SpiralIcon";
import { SplitIcon } from "iconkit/icons/SplitIcon";
import { SplotchIcon } from "iconkit/icons/SplotchIcon";
import { SpoonIcon } from "iconkit/icons/SpoonIcon";
import { SportsballIcon } from "iconkit/icons/SportsballIcon";
import { SpotifyIcon } from "iconkit/icons/SpotifyIcon";
import { SprayCanIcon } from "iconkit/icons/SprayCanIcon";
import { SprinklerCeilingIcon } from "iconkit/icons/SprinklerCeilingIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SpiralIcon": SpiralIcon,
  "SplitIcon": SplitIcon,
  "SplotchIcon": SplotchIcon,
  "SpoonIcon": SpoonIcon,
  "SportsballIcon": SportsballIcon,
  "SpotifyIcon": SpotifyIcon,
  "SprayCanIcon": SprayCanIcon,
  "SprinklerCeilingIcon": SprinklerCeilingIcon,
};
