import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CoffinCrossIcon } from "iconkit/icons/CoffinCrossIcon";
import { CoffinIcon } from "iconkit/icons/CoffinIcon";
import { CogIcon } from "iconkit/icons/CogIcon";
import { CogsIcon } from "iconkit/icons/CogsIcon";
import { CoinBlankIcon } from "iconkit/icons/CoinBlankIcon";
import { CoinFrontIcon } from "iconkit/icons/CoinFrontIcon";
import { CoinIcon } from "iconkit/icons/CoinIcon";
import { CoinVerticalIcon } from "iconkit/icons/CoinVerticalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CoffinCrossIcon": CoffinCrossIcon,
  "CoffinIcon": CoffinIcon,
  "CogIcon": CogIcon,
  "CogsIcon": CogsIcon,
  "CoinBlankIcon": CoinBlankIcon,
  "CoinFrontIcon": CoinFrontIcon,
  "CoinIcon": CoinIcon,
  "CoinVerticalIcon": CoinVerticalIcon,
};
