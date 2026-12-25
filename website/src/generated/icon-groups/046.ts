import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Battery4Icon } from "iconkit/icons/Battery4Icon";
import { BatteryBoltIcon } from "iconkit/icons/BatteryBoltIcon";
import { BatteryCarIcon } from "iconkit/icons/BatteryCarIcon";
import { BatteryExclamationIcon } from "iconkit/icons/BatteryExclamationIcon";
import { BatteryIcon } from "iconkit/icons/BatteryIcon";
import { BatterySlashIcon } from "iconkit/icons/BatterySlashIcon";
import { BattleNetIcon } from "iconkit/icons/BattleNetIcon";
import { BedAltIcon } from "iconkit/icons/BedAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Battery4Icon": Battery4Icon,
  "BatteryBoltIcon": BatteryBoltIcon,
  "BatteryCarIcon": BatteryCarIcon,
  "BatteryExclamationIcon": BatteryExclamationIcon,
  "BatteryIcon": BatteryIcon,
  "BatterySlashIcon": BatterySlashIcon,
  "BattleNetIcon": BattleNetIcon,
  "BedAltIcon": BedAltIcon,
};
