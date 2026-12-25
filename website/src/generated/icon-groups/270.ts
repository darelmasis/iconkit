import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HeartRateIcon } from "iconkit/icons/HeartRateIcon";
import { HeartSlashIcon } from "iconkit/icons/HeartSlashIcon";
import { HeartSquareIcon } from "iconkit/icons/HeartSquareIcon";
import { HeartsIcon } from "iconkit/icons/HeartsIcon";
import { HeatIcon } from "iconkit/icons/HeatIcon";
import { HelicopterIcon } from "iconkit/icons/HelicopterIcon";
import { HelicopterSymbolIcon } from "iconkit/icons/HelicopterSymbolIcon";
import { HelmetBattleIcon } from "iconkit/icons/HelmetBattleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HeartRateIcon": HeartRateIcon,
  "HeartSlashIcon": HeartSlashIcon,
  "HeartSquareIcon": HeartSquareIcon,
  "HeartsIcon": HeartsIcon,
  "HeatIcon": HeatIcon,
  "HelicopterIcon": HelicopterIcon,
  "HelicopterSymbolIcon": HelicopterSymbolIcon,
  "HelmetBattleIcon": HelmetBattleIcon,
};
