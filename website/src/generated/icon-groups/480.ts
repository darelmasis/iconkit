import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TemperatureLowIcon } from "iconkit/icons/TemperatureLowIcon";
import { TemperatureSlashIcon } from "iconkit/icons/TemperatureSlashIcon";
import { TencentWeiboIcon } from "iconkit/icons/TencentWeiboIcon";
import { TengeIcon } from "iconkit/icons/TengeIcon";
import { TennisBallIcon } from "iconkit/icons/TennisBallIcon";
import { TentArrowDownToLineIcon } from "iconkit/icons/TentArrowDownToLineIcon";
import { TentArrowLeftRightIcon } from "iconkit/icons/TentArrowLeftRightIcon";
import { TentArrowTurnLeftIcon } from "iconkit/icons/TentArrowTurnLeftIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TemperatureLowIcon": TemperatureLowIcon,
  "TemperatureSlashIcon": TemperatureSlashIcon,
  "TencentWeiboIcon": TencentWeiboIcon,
  "TengeIcon": TengeIcon,
  "TennisBallIcon": TennisBallIcon,
  "TentArrowDownToLineIcon": TentArrowDownToLineIcon,
  "TentArrowLeftRightIcon": TentArrowLeftRightIcon,
  "TentArrowTurnLeftIcon": TentArrowTurnLeftIcon,
};
