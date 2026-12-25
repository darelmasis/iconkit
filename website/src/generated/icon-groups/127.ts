import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleTurkishLiraIcon } from "iconkit/icons/CircleTurkishLiraIcon";
import { CircleUIcon } from "iconkit/icons/CircleUIcon";
import { CircleUpLeftIcon } from "iconkit/icons/CircleUpLeftIcon";
import { CircleUpRightIcon } from "iconkit/icons/CircleUpRightIcon";
import { CircleUserCircleCheckIcon } from "iconkit/icons/CircleUserCircleCheckIcon";
import { CircleUserCircleExclamationIcon } from "iconkit/icons/CircleUserCircleExclamationIcon";
import { CircleUserCircleMinusIcon } from "iconkit/icons/CircleUserCircleMinusIcon";
import { CircleUserCircleMoonIcon } from "iconkit/icons/CircleUserCircleMoonIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleTurkishLiraIcon": CircleTurkishLiraIcon,
  "CircleUIcon": CircleUIcon,
  "CircleUpLeftIcon": CircleUpLeftIcon,
  "CircleUpRightIcon": CircleUpRightIcon,
  "CircleUserCircleCheckIcon": CircleUserCircleCheckIcon,
  "CircleUserCircleExclamationIcon": CircleUserCircleExclamationIcon,
  "CircleUserCircleMinusIcon": CircleUserCircleMinusIcon,
  "CircleUserCircleMoonIcon": CircleUserCircleMoonIcon,
};
