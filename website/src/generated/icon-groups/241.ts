import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GaugeLowIcon } from "iconkit/icons/GaugeLowIcon";
import { GaugeMaxIcon } from "iconkit/icons/GaugeMaxIcon";
import { GaugeMinIcon } from "iconkit/icons/GaugeMinIcon";
import { GaugeSimpleHighIcon } from "iconkit/icons/GaugeSimpleHighIcon";
import { GaugeSimpleIcon } from "iconkit/icons/GaugeSimpleIcon";
import { GaugeSimpleLowIcon } from "iconkit/icons/GaugeSimpleLowIcon";
import { GaugeSimpleMaxIcon } from "iconkit/icons/GaugeSimpleMaxIcon";
import { GaugeSimpleMinIcon } from "iconkit/icons/GaugeSimpleMinIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GaugeLowIcon": GaugeLowIcon,
  "GaugeMaxIcon": GaugeMaxIcon,
  "GaugeMinIcon": GaugeMinIcon,
  "GaugeSimpleHighIcon": GaugeSimpleHighIcon,
  "GaugeSimpleIcon": GaugeSimpleIcon,
  "GaugeSimpleLowIcon": GaugeSimpleLowIcon,
  "GaugeSimpleMaxIcon": GaugeSimpleMaxIcon,
  "GaugeSimpleMinIcon": GaugeSimpleMinIcon,
};
