import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BusSchoolIcon } from "iconkit/icons/BusSchoolIcon";
import { BusSideIcon } from "iconkit/icons/BusSideIcon";
import { BusStopIcon } from "iconkit/icons/BusStopIcon";
import { BusinessFrontIcon } from "iconkit/icons/BusinessFrontIcon";
import { ButterIcon } from "iconkit/icons/ButterIcon";
import { ButterflyIcon } from "iconkit/icons/ButterflyIcon";
import { BuyNLargeIcon } from "iconkit/icons/BuyNLargeIcon";
import { BuyselladsIcon } from "iconkit/icons/BuyselladsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BusSchoolIcon": BusSchoolIcon,
  "BusSideIcon": BusSideIcon,
  "BusStopIcon": BusStopIcon,
  "BusinessFrontIcon": BusinessFrontIcon,
  "ButterIcon": ButterIcon,
  "ButterflyIcon": ButterflyIcon,
  "BuyNLargeIcon": BuyNLargeIcon,
  "BuyselladsIcon": BuyselladsIcon,
};
