import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CircleCediIcon } from "iconkit/icons/CircleCediIcon";
import { CircleCentIcon } from "iconkit/icons/CircleCentIcon";
import { CircleChfIcon } from "iconkit/icons/CircleChfIcon";
import { CircleColonIcon } from "iconkit/icons/CircleColonIcon";
import { CircleCruzeiroIcon } from "iconkit/icons/CircleCruzeiroIcon";
import { CircleCurrencyIcon } from "iconkit/icons/CircleCurrencyIcon";
import { CircleDIcon } from "iconkit/icons/CircleDIcon";
import { CircleDanishKroneIcon } from "iconkit/icons/CircleDanishKroneIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CircleCediIcon": CircleCediIcon,
  "CircleCentIcon": CircleCentIcon,
  "CircleChfIcon": CircleChfIcon,
  "CircleColonIcon": CircleColonIcon,
  "CircleCruzeiroIcon": CircleCruzeiroIcon,
  "CircleCurrencyIcon": CircleCurrencyIcon,
  "CircleDIcon": CircleDIcon,
  "CircleDanishKroneIcon": CircleDanishKroneIcon,
};
