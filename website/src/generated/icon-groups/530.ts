import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WarehouseIcon } from "iconkit/icons/WarehouseIcon";
import { WasherIcon } from "iconkit/icons/WasherIcon";
import { WatchAppleIcon } from "iconkit/icons/WatchAppleIcon";
import { WatchCalculatorIcon } from "iconkit/icons/WatchCalculatorIcon";
import { WatchFitnessIcon } from "iconkit/icons/WatchFitnessIcon";
import { WatchIcon } from "iconkit/icons/WatchIcon";
import { WatchSmartIcon } from "iconkit/icons/WatchSmartIcon";
import { WatchmanMonitoringIcon } from "iconkit/icons/WatchmanMonitoringIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WarehouseIcon": WarehouseIcon,
  "WasherIcon": WasherIcon,
  "WatchAppleIcon": WatchAppleIcon,
  "WatchCalculatorIcon": WatchCalculatorIcon,
  "WatchFitnessIcon": WatchFitnessIcon,
  "WatchIcon": WatchIcon,
  "WatchSmartIcon": WatchSmartIcon,
  "WatchmanMonitoringIcon": WatchmanMonitoringIcon,
};
