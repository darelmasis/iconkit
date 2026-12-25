import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PlugCirclePlusIcon } from "iconkit/icons/PlugCirclePlusIcon";
import { PlugCircleXmarkIcon } from "iconkit/icons/PlugCircleXmarkIcon";
import { PlugIcon } from "iconkit/icons/PlugIcon";
import { PlusLargeIcon } from "iconkit/icons/PlusLargeIcon";
import { PlusMinusIcon } from "iconkit/icons/PlusMinusIcon";
import { PlusSquareIcon } from "iconkit/icons/PlusSquareIcon";
import { PodcastIcon } from "iconkit/icons/PodcastIcon";
import { PodiumIcon } from "iconkit/icons/PodiumIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PlugCirclePlusIcon": PlugCirclePlusIcon,
  "PlugCircleXmarkIcon": PlugCircleXmarkIcon,
  "PlugIcon": PlugIcon,
  "PlusLargeIcon": PlusLargeIcon,
  "PlusMinusIcon": PlusMinusIcon,
  "PlusSquareIcon": PlusSquareIcon,
  "PodcastIcon": PodcastIcon,
  "PodiumIcon": PodiumIcon,
};
