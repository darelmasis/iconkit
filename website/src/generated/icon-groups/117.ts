import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleExclamationIcon } from "iconkit/icons/CircleExclamationIcon";
import { CircleFIcon } from "iconkit/icons/CircleFIcon";
import { CircleFlorinIcon } from "iconkit/icons/CircleFlorinIcon";
import { CircleFrancIcon } from "iconkit/icons/CircleFrancIcon";
import { CircleGIcon } from "iconkit/icons/CircleGIcon";
import { CircleGfIcon } from "iconkit/icons/CircleGfIcon";
import { CircleGuaraniIcon } from "iconkit/icons/CircleGuaraniIcon";
import { CircleHIcon } from "iconkit/icons/CircleHIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleExclamationIcon": CircleExclamationIcon,
  "CircleFIcon": CircleFIcon,
  "CircleFlorinIcon": CircleFlorinIcon,
  "CircleFrancIcon": CircleFrancIcon,
  "CircleGIcon": CircleGIcon,
  "CircleGfIcon": CircleGfIcon,
  "CircleGuaraniIcon": CircleGuaraniIcon,
  "CircleHIcon": CircleHIcon,
};
