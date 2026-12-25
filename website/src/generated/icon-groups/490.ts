import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TowerReceiveIcon } from "iconkit/icons/TowerReceiveIcon";
import { TractorIcon } from "iconkit/icons/TractorIcon";
import { TradeFederationIcon } from "iconkit/icons/TradeFederationIcon";
import { TrademarkIcon } from "iconkit/icons/TrademarkIcon";
import { TrafficConeIcon } from "iconkit/icons/TrafficConeIcon";
import { TrafficLightGoIcon } from "iconkit/icons/TrafficLightGoIcon";
import { TrafficLightIcon } from "iconkit/icons/TrafficLightIcon";
import { TrafficLightSlowIcon } from "iconkit/icons/TrafficLightSlowIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TowerReceiveIcon": TowerReceiveIcon,
  "TractorIcon": TractorIcon,
  "TradeFederationIcon": TradeFederationIcon,
  "TrademarkIcon": TrademarkIcon,
  "TrafficConeIcon": TrafficConeIcon,
  "TrafficLightGoIcon": TrafficLightGoIcon,
  "TrafficLightIcon": TrafficLightIcon,
  "TrafficLightSlowIcon": TrafficLightSlowIcon,
};
