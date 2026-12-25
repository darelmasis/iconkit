import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BraIcon } from "iconkit/icons/BraIcon";
import { BracketCurlyIcon } from "iconkit/icons/BracketCurlyIcon";
import { BracketCurlyRightIcon } from "iconkit/icons/BracketCurlyRightIcon";
import { BracketIcon } from "iconkit/icons/BracketIcon";
import { BracketRoundIcon } from "iconkit/icons/BracketRoundIcon";
import { BracketRoundRightIcon } from "iconkit/icons/BracketRoundRightIcon";
import { BracketSquareRightIcon } from "iconkit/icons/BracketSquareRightIcon";
import { BracketsCurlyIcon } from "iconkit/icons/BracketsCurlyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BraIcon": BraIcon,
  "BracketCurlyIcon": BracketCurlyIcon,
  "BracketCurlyRightIcon": BracketCurlyRightIcon,
  "BracketIcon": BracketIcon,
  "BracketRoundIcon": BracketRoundIcon,
  "BracketRoundRightIcon": BracketRoundRightIcon,
  "BracketSquareRightIcon": BracketSquareRightIcon,
  "BracketsCurlyIcon": BracketsCurlyIcon,
};
