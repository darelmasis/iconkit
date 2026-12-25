import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TrashCanArrowTurnLeftIcon } from "iconkit/icons/TrashCanArrowTurnLeftIcon";
import { TrashCanArrowUpIcon } from "iconkit/icons/TrashCanArrowUpIcon";
import { TrashCanCheckIcon } from "iconkit/icons/TrashCanCheckIcon";
import { TrashCanClockIcon } from "iconkit/icons/TrashCanClockIcon";
import { TrashCanListIcon } from "iconkit/icons/TrashCanListIcon";
import { TrashCanPlusIcon } from "iconkit/icons/TrashCanPlusIcon";
import { TrashCanXmarkIcon } from "iconkit/icons/TrashCanXmarkIcon";
import { TrashCheckIcon } from "iconkit/icons/TrashCheckIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TrashCanArrowTurnLeftIcon": TrashCanArrowTurnLeftIcon,
  "TrashCanArrowUpIcon": TrashCanArrowUpIcon,
  "TrashCanCheckIcon": TrashCanCheckIcon,
  "TrashCanClockIcon": TrashCanClockIcon,
  "TrashCanListIcon": TrashCanListIcon,
  "TrashCanPlusIcon": TrashCanPlusIcon,
  "TrashCanXmarkIcon": TrashCanXmarkIcon,
  "TrashCheckIcon": TrashCheckIcon,
};
