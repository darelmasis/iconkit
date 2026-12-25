import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GasPumpIcon } from "iconkit/icons/GasPumpIcon";
import { GasPumpLeftIcon } from "iconkit/icons/GasPumpLeftIcon";
import { GasPumpRightIcon } from "iconkit/icons/GasPumpRightIcon";
import { GasPumpSlashIcon } from "iconkit/icons/GasPumpSlashIcon";
import { GaugeCircleBoltIcon } from "iconkit/icons/GaugeCircleBoltIcon";
import { GaugeCircleMinusIcon } from "iconkit/icons/GaugeCircleMinusIcon";
import { GaugeCirclePlusIcon } from "iconkit/icons/GaugeCirclePlusIcon";
import { GaugeHighIcon } from "iconkit/icons/GaugeHighIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GasPumpIcon": GasPumpIcon,
  "GasPumpLeftIcon": GasPumpLeftIcon,
  "GasPumpRightIcon": GasPumpRightIcon,
  "GasPumpSlashIcon": GasPumpSlashIcon,
  "GaugeCircleBoltIcon": GaugeCircleBoltIcon,
  "GaugeCircleMinusIcon": GaugeCircleMinusIcon,
  "GaugeCirclePlusIcon": GaugeCirclePlusIcon,
  "GaugeHighIcon": GaugeHighIcon,
};
