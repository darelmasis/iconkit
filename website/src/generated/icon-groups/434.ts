import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SnapchatIcon } from "iconkit/icons/SnapchatIcon";
import { SnapchatSquareIcon } from "iconkit/icons/SnapchatSquareIcon";
import { SneakerIcon } from "iconkit/icons/SneakerIcon";
import { SneakerRunningIcon } from "iconkit/icons/SneakerRunningIcon";
import { SnoozeIcon } from "iconkit/icons/SnoozeIcon";
import { SnowBlowingIcon } from "iconkit/icons/SnowBlowingIcon";
import { SnowflakeDropletsIcon } from "iconkit/icons/SnowflakeDropletsIcon";
import { SnowflakeIcon } from "iconkit/icons/SnowflakeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SnapchatIcon": SnapchatIcon,
  "SnapchatSquareIcon": SnapchatSquareIcon,
  "SneakerIcon": SneakerIcon,
  "SneakerRunningIcon": SneakerRunningIcon,
  "SnoozeIcon": SnoozeIcon,
  "SnowBlowingIcon": SnowBlowingIcon,
  "SnowflakeDropletsIcon": SnowflakeDropletsIcon,
  "SnowflakeIcon": SnowflakeIcon,
};
