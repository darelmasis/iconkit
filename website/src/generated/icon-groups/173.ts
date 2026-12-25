import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { DiamondTurnRightIcon } from "iconkit/icons/DiamondTurnRightIcon";
import { Diamonds4Icon } from "iconkit/icons/Diamonds4Icon";
import { DiasporaIcon } from "iconkit/icons/DiasporaIcon";
import { DiceD10Icon } from "iconkit/icons/DiceD10Icon";
import { DiceD12Icon } from "iconkit/icons/DiceD12Icon";
import { DiceD20Icon } from "iconkit/icons/DiceD20Icon";
import { DiceD4Icon } from "iconkit/icons/DiceD4Icon";
import { DiceD6Icon } from "iconkit/icons/DiceD6Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "DiamondTurnRightIcon": DiamondTurnRightIcon,
  "Diamonds4Icon": Diamonds4Icon,
  "DiasporaIcon": DiasporaIcon,
  "DiceD10Icon": DiceD10Icon,
  "DiceD12Icon": DiceD12Icon,
  "DiceD20Icon": DiceD20Icon,
  "DiceD4Icon": DiceD4Icon,
  "DiceD6Icon": DiceD6Icon,
};
