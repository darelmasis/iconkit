import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BagsShoppingIcon } from "iconkit/icons/BagsShoppingIcon";
import { BaguetteIcon } from "iconkit/icons/BaguetteIcon";
import { BahaiIcon } from "iconkit/icons/BahaiIcon";
import { BahtSignIcon } from "iconkit/icons/BahtSignIcon";
import { BalanceScaleIcon } from "iconkit/icons/BalanceScaleIcon";
import { BalanceScaleLeftIcon } from "iconkit/icons/BalanceScaleLeftIcon";
import { BalanceScaleRightIcon } from "iconkit/icons/BalanceScaleRightIcon";
import { BallPileIcon } from "iconkit/icons/BallPileIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BagsShoppingIcon": BagsShoppingIcon,
  "BaguetteIcon": BaguetteIcon,
  "BahaiIcon": BahaiIcon,
  "BahtSignIcon": BahtSignIcon,
  "BalanceScaleIcon": BalanceScaleIcon,
  "BalanceScaleLeftIcon": BalanceScaleLeftIcon,
  "BalanceScaleRightIcon": BalanceScaleRightIcon,
  "BallPileIcon": BallPileIcon,
};
