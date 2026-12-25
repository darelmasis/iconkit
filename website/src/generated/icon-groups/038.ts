import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BadgeSheriffIcon } from "iconkit/icons/BadgeSheriffIcon";
import { BadgerHoneyIcon } from "iconkit/icons/BadgerHoneyIcon";
import { BadmintonIcon } from "iconkit/icons/BadmintonIcon";
import { BagSeedlingIcon } from "iconkit/icons/BagSeedlingIcon";
import { BagShoppingIcon } from "iconkit/icons/BagShoppingIcon";
import { BagShoppingMinusIcon } from "iconkit/icons/BagShoppingMinusIcon";
import { BagShoppingPlusIcon } from "iconkit/icons/BagShoppingPlusIcon";
import { BagelIcon } from "iconkit/icons/BagelIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BadgeSheriffIcon": BadgeSheriffIcon,
  "BadgerHoneyIcon": BadgerHoneyIcon,
  "BadmintonIcon": BadmintonIcon,
  "BagSeedlingIcon": BagSeedlingIcon,
  "BagShoppingIcon": BagShoppingIcon,
  "BagShoppingMinusIcon": BagShoppingMinusIcon,
  "BagShoppingPlusIcon": BagShoppingPlusIcon,
  "BagelIcon": BagelIcon,
};
