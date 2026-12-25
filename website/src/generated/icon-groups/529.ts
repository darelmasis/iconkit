import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WagonCoveredIcon } from "iconkit/icons/WagonCoveredIcon";
import { WalkerIcon } from "iconkit/icons/WalkerIcon";
import { WalkieTalkieIcon } from "iconkit/icons/WalkieTalkieIcon";
import { WalletIcon } from "iconkit/icons/WalletIcon";
import { WandIcon } from "iconkit/icons/WandIcon";
import { WandSparklesIcon } from "iconkit/icons/WandSparklesIcon";
import { WardrobeIcon } from "iconkit/icons/WardrobeIcon";
import { WarehouseAltIcon } from "iconkit/icons/WarehouseAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WagonCoveredIcon": WagonCoveredIcon,
  "WalkerIcon": WalkerIcon,
  "WalkieTalkieIcon": WalkieTalkieIcon,
  "WalletIcon": WalletIcon,
  "WandIcon": WandIcon,
  "WandSparklesIcon": WandSparklesIcon,
  "WardrobeIcon": WardrobeIcon,
  "WarehouseAltIcon": WarehouseAltIcon,
};
