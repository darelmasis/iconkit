import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CodebergIcon } from "iconkit/icons/CodebergIcon";
import { CodepenIcon } from "iconkit/icons/CodepenIcon";
import { CodiepieIcon } from "iconkit/icons/CodiepieIcon";
import { CoffeeBeanIcon } from "iconkit/icons/CoffeeBeanIcon";
import { CoffeeBeansIcon } from "iconkit/icons/CoffeeBeansIcon";
import { CoffeeIcon } from "iconkit/icons/CoffeeIcon";
import { CoffeePotIcon } from "iconkit/icons/CoffeePotIcon";
import { CoffeeTogoIcon } from "iconkit/icons/CoffeeTogoIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CodebergIcon": CodebergIcon,
  "CodepenIcon": CodepenIcon,
  "CodiepieIcon": CodiepieIcon,
  "CoffeeBeanIcon": CoffeeBeanIcon,
  "CoffeeBeansIcon": CoffeeBeansIcon,
  "CoffeeIcon": CoffeeIcon,
  "CoffeePotIcon": CoffeePotIcon,
  "CoffeeTogoIcon": CoffeeTogoIcon,
};
