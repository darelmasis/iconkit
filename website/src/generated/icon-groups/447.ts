import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareGIcon } from "iconkit/icons/SquareGIcon";
import { SquareGuaraniIcon } from "iconkit/icons/SquareGuaraniIcon";
import { SquareHalfHorizontalIcon } from "iconkit/icons/SquareHalfHorizontalIcon";
import { SquareHalfIcon } from "iconkit/icons/SquareHalfIcon";
import { SquareHalfStrokeHorizontalIcon } from "iconkit/icons/SquareHalfStrokeHorizontalIcon";
import { SquareHalfStrokeIcon } from "iconkit/icons/SquareHalfStrokeIcon";
import { SquareHryvniaIcon } from "iconkit/icons/SquareHryvniaIcon";
import { SquareIIcon } from "iconkit/icons/SquareIIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareGIcon": SquareGIcon,
  "SquareGuaraniIcon": SquareGuaraniIcon,
  "SquareHalfHorizontalIcon": SquareHalfHorizontalIcon,
  "SquareHalfIcon": SquareHalfIcon,
  "SquareHalfStrokeHorizontalIcon": SquareHalfStrokeHorizontalIcon,
  "SquareHalfStrokeIcon": SquareHalfStrokeIcon,
  "SquareHryvniaIcon": SquareHryvniaIcon,
  "SquareIIcon": SquareIIcon,
};
