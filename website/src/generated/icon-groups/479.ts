import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Temperature3Icon } from "iconkit/icons/Temperature3Icon";
import { Temperature4Icon } from "iconkit/icons/Temperature4Icon";
import { TemperatureArrowDownIcon } from "iconkit/icons/TemperatureArrowDownIcon";
import { TemperatureArrowUpIcon } from "iconkit/icons/TemperatureArrowUpIcon";
import { TemperatureFrigidIcon } from "iconkit/icons/TemperatureFrigidIcon";
import { TemperatureHighIcon } from "iconkit/icons/TemperatureHighIcon";
import { TemperatureHotIcon } from "iconkit/icons/TemperatureHotIcon";
import { TemperatureListIcon } from "iconkit/icons/TemperatureListIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Temperature3Icon": Temperature3Icon,
  "Temperature4Icon": Temperature4Icon,
  "TemperatureArrowDownIcon": TemperatureArrowDownIcon,
  "TemperatureArrowUpIcon": TemperatureArrowUpIcon,
  "TemperatureFrigidIcon": TemperatureFrigidIcon,
  "TemperatureHighIcon": TemperatureHighIcon,
  "TemperatureHotIcon": TemperatureHotIcon,
  "TemperatureListIcon": TemperatureListIcon,
};
