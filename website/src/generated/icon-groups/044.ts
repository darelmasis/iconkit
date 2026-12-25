import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BarsStaggeredIcon } from "iconkit/icons/BarsStaggeredIcon";
import { BaseballBatBallIcon } from "iconkit/icons/BaseballBatBallIcon";
import { BaseballBatIcon } from "iconkit/icons/BaseballBatIcon";
import { BaseballIcon } from "iconkit/icons/BaseballIcon";
import { BasketShoppingIcon } from "iconkit/icons/BasketShoppingIcon";
import { BasketShoppingMinusIcon } from "iconkit/icons/BasketShoppingMinusIcon";
import { BasketShoppingPlusIcon } from "iconkit/icons/BasketShoppingPlusIcon";
import { BasketShoppingSimpleIcon } from "iconkit/icons/BasketShoppingSimpleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BarsStaggeredIcon": BarsStaggeredIcon,
  "BaseballBatBallIcon": BaseballBatBallIcon,
  "BaseballBatIcon": BaseballBatIcon,
  "BaseballIcon": BaseballIcon,
  "BasketShoppingIcon": BasketShoppingIcon,
  "BasketShoppingMinusIcon": BasketShoppingMinusIcon,
  "BasketShoppingPlusIcon": BasketShoppingPlusIcon,
  "BasketShoppingSimpleIcon": BasketShoppingSimpleIcon,
};
