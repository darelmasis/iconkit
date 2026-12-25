import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareSIcon } from "iconkit/icons/SquareSIcon";
import { SquareShekelIcon } from "iconkit/icons/SquareShekelIcon";
import { SquareSmallIcon } from "iconkit/icons/SquareSmallIcon";
import { SquareStarIcon } from "iconkit/icons/SquareStarIcon";
import { SquareSteamIcon } from "iconkit/icons/SquareSteamIcon";
import { SquareSterlingIcon } from "iconkit/icons/SquareSterlingIcon";
import { SquareSwedishKronaIcon } from "iconkit/icons/SquareSwedishKronaIcon";
import { SquareTIcon } from "iconkit/icons/SquareTIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareSIcon": SquareSIcon,
  "SquareShekelIcon": SquareShekelIcon,
  "SquareSmallIcon": SquareSmallIcon,
  "SquareStarIcon": SquareStarIcon,
  "SquareSteamIcon": SquareSteamIcon,
  "SquareSterlingIcon": SquareSterlingIcon,
  "SquareSwedishKronaIcon": SquareSwedishKronaIcon,
  "SquareTIcon": SquareTIcon,
};
