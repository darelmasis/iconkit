import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareIcon } from "iconkit/icons/SquareIcon";
import { SquareIndianRupeeIcon } from "iconkit/icons/SquareIndianRupeeIcon";
import { SquareJIcon } from "iconkit/icons/SquareJIcon";
import { SquareKIcon } from "iconkit/icons/SquareKIcon";
import { SquareKanbanIcon } from "iconkit/icons/SquareKanbanIcon";
import { SquareKipIcon } from "iconkit/icons/SquareKipIcon";
import { SquareLIcon } from "iconkit/icons/SquareLIcon";
import { SquareLariIcon } from "iconkit/icons/SquareLariIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareIcon": SquareIcon,
  "SquareIndianRupeeIcon": SquareIndianRupeeIcon,
  "SquareJIcon": SquareJIcon,
  "SquareKIcon": SquareKIcon,
  "SquareKanbanIcon": SquareKanbanIcon,
  "SquareKipIcon": SquareKipIcon,
  "SquareLIcon": SquareLIcon,
  "SquareLariIcon": SquareLariIcon,
};
