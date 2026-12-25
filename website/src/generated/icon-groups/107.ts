import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ChessRookAltIcon } from "iconkit/icons/ChessRookAltIcon";
import { ChessRookIcon } from "iconkit/icons/ChessRookIcon";
import { ChestDrawersIcon } from "iconkit/icons/ChestDrawersIcon";
import { ChestnutIcon } from "iconkit/icons/ChestnutIcon";
import { ChevronCircleDownIcon } from "iconkit/icons/ChevronCircleDownIcon";
import { ChevronCircleLeftIcon } from "iconkit/icons/ChevronCircleLeftIcon";
import { ChevronCircleRightIcon } from "iconkit/icons/ChevronCircleRightIcon";
import { ChevronCircleUpIcon } from "iconkit/icons/ChevronCircleUpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ChessRookAltIcon": ChessRookAltIcon,
  "ChessRookIcon": ChessRookIcon,
  "ChestDrawersIcon": ChestDrawersIcon,
  "ChestnutIcon": ChestnutIcon,
  "ChevronCircleDownIcon": ChevronCircleDownIcon,
  "ChevronCircleLeftIcon": ChevronCircleLeftIcon,
  "ChevronCircleRightIcon": ChevronCircleRightIcon,
  "ChevronCircleUpIcon": ChevronCircleUpIcon,
};
