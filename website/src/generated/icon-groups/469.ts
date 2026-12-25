import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SwordsIcon } from "iconkit/icons/SwordsIcon";
import { SwordsLaserIcon } from "iconkit/icons/SwordsLaserIcon";
import { SymfonyIcon } from "iconkit/icons/SymfonyIcon";
import { SymfonycastsIcon } from "iconkit/icons/SymfonycastsIcon";
import { SynagogueIcon } from "iconkit/icons/SynagogueIcon";
import { SyringeIcon } from "iconkit/icons/SyringeIcon";
import { TIcon } from "iconkit/icons/TIcon";
import { TRexIcon } from "iconkit/icons/TRexIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SwordsIcon": SwordsIcon,
  "SwordsLaserIcon": SwordsLaserIcon,
  "SymfonyIcon": SymfonyIcon,
  "SymfonycastsIcon": SymfonycastsIcon,
  "SynagogueIcon": SynagogueIcon,
  "SyringeIcon": SyringeIcon,
  "TIcon": TIcon,
  "TRexIcon": TRexIcon,
};
