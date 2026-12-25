import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BullseyePointerIcon } from "iconkit/icons/BullseyePointerIcon";
import { BuoyIcon } from "iconkit/icons/BuoyIcon";
import { BuoyMooringIcon } from "iconkit/icons/BuoyMooringIcon";
import { BurgerCheeseIcon } from "iconkit/icons/BurgerCheeseIcon";
import { BurgerFriesIcon } from "iconkit/icons/BurgerFriesIcon";
import { BurgerGlassIcon } from "iconkit/icons/BurgerGlassIcon";
import { BurgerIcon } from "iconkit/icons/BurgerIcon";
import { BurgerLettuceIcon } from "iconkit/icons/BurgerLettuceIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BullseyePointerIcon": BullseyePointerIcon,
  "BuoyIcon": BuoyIcon,
  "BuoyMooringIcon": BuoyMooringIcon,
  "BurgerCheeseIcon": BurgerCheeseIcon,
  "BurgerFriesIcon": BurgerFriesIcon,
  "BurgerGlassIcon": BurgerGlassIcon,
  "BurgerIcon": BurgerIcon,
  "BurgerLettuceIcon": BurgerLettuceIcon,
};
