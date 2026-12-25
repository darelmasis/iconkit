import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowTurnDownLeftIcon } from "iconkit/icons/ArrowTurnDownLeftIcon";
import { ArrowTurnDownRightIcon } from "iconkit/icons/ArrowTurnDownRightIcon";
import { ArrowTurnLeftDownIcon } from "iconkit/icons/ArrowTurnLeftDownIcon";
import { ArrowTurnLeftIcon } from "iconkit/icons/ArrowTurnLeftIcon";
import { ArrowTurnLeftUpIcon } from "iconkit/icons/ArrowTurnLeftUpIcon";
import { ArrowTurnRightIcon } from "iconkit/icons/ArrowTurnRightIcon";
import { ArrowTurnUpIcon } from "iconkit/icons/ArrowTurnUpIcon";
import { ArrowUTurnDownLeftIcon } from "iconkit/icons/ArrowUTurnDownLeftIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowTurnDownLeftIcon": ArrowTurnDownLeftIcon,
  "ArrowTurnDownRightIcon": ArrowTurnDownRightIcon,
  "ArrowTurnLeftDownIcon": ArrowTurnLeftDownIcon,
  "ArrowTurnLeftIcon": ArrowTurnLeftIcon,
  "ArrowTurnLeftUpIcon": ArrowTurnLeftUpIcon,
  "ArrowTurnRightIcon": ArrowTurnRightIcon,
  "ArrowTurnUpIcon": ArrowTurnUpIcon,
  "ArrowUTurnDownLeftIcon": ArrowUTurnDownLeftIcon,
};
