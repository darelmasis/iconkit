import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ShippingFastIcon } from "iconkit/icons/ShippingFastIcon";
import { ShippingTimedIcon } from "iconkit/icons/ShippingTimedIcon";
import { ShirtIcon } from "iconkit/icons/ShirtIcon";
import { ShirtJerseyIcon } from "iconkit/icons/ShirtJerseyIcon";
import { ShirtLongSleeveIcon } from "iconkit/icons/ShirtLongSleeveIcon";
import { ShirtRunningIcon } from "iconkit/icons/ShirtRunningIcon";
import { ShirtTankTopIcon } from "iconkit/icons/ShirtTankTopIcon";
import { ShirtsinbulkIcon } from "iconkit/icons/ShirtsinbulkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ShippingFastIcon": ShippingFastIcon,
  "ShippingTimedIcon": ShippingTimedIcon,
  "ShirtIcon": ShirtIcon,
  "ShirtJerseyIcon": ShirtJerseyIcon,
  "ShirtLongSleeveIcon": ShirtLongSleeveIcon,
  "ShirtRunningIcon": ShirtRunningIcon,
  "ShirtTankTopIcon": ShirtTankTopIcon,
  "ShirtsinbulkIcon": ShirtsinbulkIcon,
};
