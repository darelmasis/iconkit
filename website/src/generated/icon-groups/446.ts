import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareEqualsIcon } from "iconkit/icons/SquareEqualsIcon";
import { SquareEuroIcon } from "iconkit/icons/SquareEuroIcon";
import { SquareEurozoneIcon } from "iconkit/icons/SquareEurozoneIcon";
import { SquareFIcon } from "iconkit/icons/SquareFIcon";
import { SquareFigmaIcon } from "iconkit/icons/SquareFigmaIcon";
import { SquareFlorinIcon } from "iconkit/icons/SquareFlorinIcon";
import { SquareFrancIcon } from "iconkit/icons/SquareFrancIcon";
import { SquareFullIcon } from "iconkit/icons/SquareFullIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareEqualsIcon": SquareEqualsIcon,
  "SquareEuroIcon": SquareEuroIcon,
  "SquareEurozoneIcon": SquareEurozoneIcon,
  "SquareFIcon": SquareFIcon,
  "SquareFigmaIcon": SquareFigmaIcon,
  "SquareFlorinIcon": SquareFlorinIcon,
  "SquareFrancIcon": SquareFrancIcon,
  "SquareFullIcon": SquareFullIcon,
};
