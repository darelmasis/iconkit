import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleUserCirclePlusIcon } from "iconkit/icons/CircleUserCirclePlusIcon";
import { CircleUserCircleQuestionIcon } from "iconkit/icons/CircleUserCircleQuestionIcon";
import { CircleUserCircleUserIcon } from "iconkit/icons/CircleUserCircleUserIcon";
import { CircleUserCircleXmarkIcon } from "iconkit/icons/CircleUserCircleXmarkIcon";
import { CircleUserClockIcon } from "iconkit/icons/CircleUserClockIcon";
import { CircleUserIcon } from "iconkit/icons/CircleUserIcon";
import { CircleVIcon } from "iconkit/icons/CircleVIcon";
import { CircleVideoIcon } from "iconkit/icons/CircleVideoIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleUserCirclePlusIcon": CircleUserCirclePlusIcon,
  "CircleUserCircleQuestionIcon": CircleUserCircleQuestionIcon,
  "CircleUserCircleUserIcon": CircleUserCircleUserIcon,
  "CircleUserCircleXmarkIcon": CircleUserCircleXmarkIcon,
  "CircleUserClockIcon": CircleUserClockIcon,
  "CircleUserIcon": CircleUserIcon,
  "CircleVIcon": CircleVIcon,
  "CircleVideoIcon": CircleVideoIcon,
};
