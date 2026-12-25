import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowsToCircleIcon } from "iconkit/icons/ArrowsToCircleIcon";
import { ArrowsToDotIcon } from "iconkit/icons/ArrowsToDotIcon";
import { ArrowsToDottedLineIcon } from "iconkit/icons/ArrowsToDottedLineIcon";
import { ArrowsToEyeIcon } from "iconkit/icons/ArrowsToEyeIcon";
import { ArrowsToLineIcon } from "iconkit/icons/ArrowsToLineIcon";
import { ArrowsTurnRightIcon } from "iconkit/icons/ArrowsTurnRightIcon";
import { ArrowsTurnToDotsIcon } from "iconkit/icons/ArrowsTurnToDotsIcon";
import { ArrowsUpDownIcon } from "iconkit/icons/ArrowsUpDownIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowsToCircleIcon": ArrowsToCircleIcon,
  "ArrowsToDotIcon": ArrowsToDotIcon,
  "ArrowsToDottedLineIcon": ArrowsToDottedLineIcon,
  "ArrowsToEyeIcon": ArrowsToEyeIcon,
  "ArrowsToLineIcon": ArrowsToLineIcon,
  "ArrowsTurnRightIcon": ArrowsTurnRightIcon,
  "ArrowsTurnToDotsIcon": ArrowsTurnToDotsIcon,
  "ArrowsUpDownIcon": ArrowsUpDownIcon,
};
