import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { StethoscopeIcon } from "iconkit/icons/StethoscopeIcon";
import { StickerMuleIcon } from "iconkit/icons/StickerMuleIcon";
import { StockingIcon } from "iconkit/icons/StockingIcon";
import { StomachIcon } from "iconkit/icons/StomachIcon";
import { StoolIcon } from "iconkit/icons/StoolIcon";
import { StopIcon } from "iconkit/icons/StopIcon";
import { Stopwatch20Icon } from "iconkit/icons/Stopwatch20Icon";
import { StopwatchIcon } from "iconkit/icons/StopwatchIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "StethoscopeIcon": StethoscopeIcon,
  "StickerMuleIcon": StickerMuleIcon,
  "StockingIcon": StockingIcon,
  "StomachIcon": StomachIcon,
  "StoolIcon": StoolIcon,
  "StopIcon": StopIcon,
  "Stopwatch20Icon": Stopwatch20Icon,
  "StopwatchIcon": StopwatchIcon,
};
