import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareCodeIcon } from "iconkit/icons/SquareCodeIcon";
import { SquareColonIcon } from "iconkit/icons/SquareColonIcon";
import { SquareCruzeiroIcon } from "iconkit/icons/SquareCruzeiroIcon";
import { SquareCurrencyIcon } from "iconkit/icons/SquareCurrencyIcon";
import { SquareDIcon } from "iconkit/icons/SquareDIcon";
import { SquareDanishKroneIcon } from "iconkit/icons/SquareDanishKroneIcon";
import { SquareDashedCirclePlusIcon } from "iconkit/icons/SquareDashedCirclePlusIcon";
import { SquareDashedIcon } from "iconkit/icons/SquareDashedIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareCodeIcon": SquareCodeIcon,
  "SquareColonIcon": SquareColonIcon,
  "SquareCruzeiroIcon": SquareCruzeiroIcon,
  "SquareCurrencyIcon": SquareCurrencyIcon,
  "SquareDIcon": SquareDIcon,
  "SquareDanishKroneIcon": SquareDanishKroneIcon,
  "SquareDashedCirclePlusIcon": SquareDashedCirclePlusIcon,
  "SquareDashedIcon": SquareDashedIcon,
};
