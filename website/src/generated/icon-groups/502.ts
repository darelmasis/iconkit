import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TumblrIcon } from "iconkit/icons/TumblrIcon";
import { TurkeyIcon } from "iconkit/icons/TurkeyIcon";
import { TurnDownLeftIcon } from "iconkit/icons/TurnDownLeftIcon";
import { TurnDownRightIcon } from "iconkit/icons/TurnDownRightIcon";
import { TurnLeftDownIcon } from "iconkit/icons/TurnLeftDownIcon";
import { TurnLeftIcon } from "iconkit/icons/TurnLeftIcon";
import { TurnLeftUpIcon } from "iconkit/icons/TurnLeftUpIcon";
import { TurnRightIcon } from "iconkit/icons/TurnRightIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TumblrIcon": TumblrIcon,
  "TurkeyIcon": TurkeyIcon,
  "TurnDownLeftIcon": TurnDownLeftIcon,
  "TurnDownRightIcon": TurnDownRightIcon,
  "TurnLeftDownIcon": TurnLeftDownIcon,
  "TurnLeftIcon": TurnLeftIcon,
  "TurnLeftUpIcon": TurnLeftUpIcon,
  "TurnRightIcon": TurnRightIcon,
};
